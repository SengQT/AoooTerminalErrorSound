import * as assert from 'assert';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as vscode from 'vscode';

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const next = <T>(event: vscode.Event<T>) => new Promise<T>((resolve) => {
    const listener = event((value) => {
        listener.dispose();
        resolve(value);
    });
});

const windows = process.platform === 'win32';
const shellPath = windows ? 'pwsh.exe' : '/bin/bash';
const succeed = windows ? 'cmd /c exit 0' : 'true';
const fail = windows ? 'cmd /c exit 1' : 'false';

suite('Chowayo', function () {
    this.timeout(30000);

    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aooo-'));
    const log = path.join(dir, 'plays.log');
    const originalPath = process.env.PATH;
    let terminal: vscode.Terminal;

    const plays = () => fs.readFileSync(log, 'utf8').split('\n').filter(Boolean).length;

    const runAndCountPlays = async (command: string) => {
        const before = plays();
        const ended = next(vscode.window.onDidEndTerminalShellExecution);
        terminal.shellIntegration!.executeCommand(command);
        const { exitCode } = await ended;
        await sleep(500);
        return { exitCode, played: plays() - before };
    };

    suiteSetup(async () => {
        fs.writeFileSync(log, '');
        if (windows) {
            fs.writeFileSync(path.join(dir, 'powershell.cmd'), `@echo played>>"${log}"\r\n`);
        } else {
            const player = process.platform === 'darwin' ? 'afplay' : 'mpg123';
            fs.writeFileSync(path.join(dir, player), `#!/bin/sh\necho played >> "${log}"\n`, { mode: 0o755 });
        }
        process.env.PATH = `${dir}${path.delimiter}${originalPath}`;

        await vscode.extensions.getExtension('sengqt.aooo-terminal-error-sound')!.activate();
        terminal = vscode.window.createTerminal({ shellPath, env: windows ? {} : { HOME: dir } });
        terminal.show();
        for (let i = 0; i < 60 && !terminal.shellIntegration; i++) {
            await sleep(250);
        }
        assert.ok(terminal.shellIntegration, 'shell integration did not start');
    });

    suiteTeardown(() => {
        process.env.PATH = originalPath;
        terminal?.dispose();
        fs.rmSync(dir, { recursive: true, force: true });
    });

    test('manual command plays the sound', async () => {
        const before = plays();
        await vscode.commands.executeCommand('aooo.chowayo');
        await sleep(500);
        assert.strictEqual(plays() - before, 1);
    });

    test('successful command is silent', async () => {
        assert.deepStrictEqual(await runAndCountPlays(succeed), { exitCode: 0, played: 0 });
    });

    test('failed command plays once', async () => {
        const { exitCode, played } = await runAndCountPlays('this-is-a-typo');
        assert.ok(exitCode, `expected a failure exit code, got ${exitCode}`);
        assert.strictEqual(played, 1);
    });

    test('disabled setting is silent', async () => {
        const config = vscode.workspace.getConfiguration('aooo');
        await config.update('enableSound', false, vscode.ConfigurationTarget.Global);
        try {
            assert.deepStrictEqual(await runAndCountPlays(fail), { exitCode: 1, played: 0 });
        } finally {
            await config.update('enableSound', undefined, vscode.ConfigurationTarget.Global);
        }
    });

    test('closing the terminal after a failure does not play again', async function () {
        if (windows) {
            this.skip();
        }
        assert.strictEqual((await runAndCountPlays(fail)).played, 1);
        const before = plays();
        const closed = next(vscode.window.onDidCloseTerminal);
        terminal.sendText('exit');
        assert.strictEqual((await closed).exitStatus?.code, 1);
        await sleep(500);
        assert.strictEqual(plays() - before, 0);
    });
});

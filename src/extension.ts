import * as vscode from 'vscode';
import * as path from 'path';
import { exec } from 'child_process';

let warned = false;

function playChowayo(context: vscode.ExtensionContext) {
    const config = vscode.workspace.getConfiguration('aooo');
    if (!config.get<boolean>('enableSound', true)) { return; }

    const soundPath = path.join(context.extensionPath, 'media', 'chowayo.mp3');

    let command: string;
    switch (process.platform) {
        case 'win32':
            command = 'powershell -NoProfile -c "Add-Type -AssemblyName presentationCore; $mp = New-Object System.Windows.Media.MediaPlayer; $mp.Open([uri]$env:AOOO_SOUND); $mp.Play(); Start-Sleep 5"';
            break;
        case 'darwin':
            command = 'afplay "$AOOO_SOUND"';
            break;
        default:
            command = 'mpg123 -q "$AOOO_SOUND" || ffplay -loglevel error -nodisp -autoexit "$AOOO_SOUND"';
            break;
    }

    exec(command, { env: { ...process.env, AOOO_SOUND: soundPath }, windowsHide: true }, (error) => {
        if (error && !warned) {
            warned = true;
            const hint = process.platform === 'linux' ? ' Install mpg123 or ffmpeg.' : '';
            vscode.window.showWarningMessage(`Aooo could not play the sound.${hint}`);
        }
    });
}

export function activate(context: vscode.ExtensionContext) {
    console.log('Chowayo Terminal Error Listener is now active!');

    const lastExitCodes = new WeakMap<vscode.Terminal, number>();

    const shellListener = vscode.window.onDidEndTerminalShellExecution((event) => {
        if (event.exitCode === undefined) { return; }
        lastExitCodes.set(event.terminal, event.exitCode);
        if (event.exitCode !== 0) {
            playChowayo(context);
            vscode.window.showErrorMessage(
                `CHOWAYO! Command failed with exit code ${event.exitCode} 🎃`
            );
        }
    });

    const closeListener = vscode.window.onDidCloseTerminal((terminal) => {
        const code = terminal.exitStatus?.code;
        if (code !== undefined && code !== 0 && code !== lastExitCodes.get(terminal)) {
            playChowayo(context);
        }
    });

    const manualCmd = vscode.commands.registerCommand('aooo.chowayo', () => {
        playChowayo(context);
    });

    context.subscriptions.push(shellListener, closeListener, manualCmd);
}

export function deactivate() { }
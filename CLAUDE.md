# Aooo Terminal Error Sound

SengQT's VS Code extension. It plays a howl when a terminal command fails. All of it is in `src/extension.ts`, with tests in `src/test/`.

Claude writes what SengQT prompts for. No comments in code: explain things in chat instead, and keep it short.

No slop, in code or README:
- Write the least code that fully works. No options nobody asked for, no new package for a few lines.
- Do not hide errors. Catch one only to tell the user what went wrong.
- README: short, simple English, no emoji or hype. Keep "What was tested" true, and say what was not checked.
- `npm install` reformats the lists in `package.json`. Undo that before committing.

Each fix gets its own branch, named `fix/short-name`. Commit only the files that belong to it.

## Test
- `npm test` compiles, lints and runs the tests in a real VS Code. Check that it says how many passed: "0 passing" also exits without an error.
- The tests use a stand-in for the player, so they do not prove that you can hear the sound. For that, press F5 and type `this-is-a-typo` in the terminal.
- GitHub runs the tests on Linux, Windows and macOS. The "Real player" steps never turn the run red, so read their logs.

## Release
1. Run `npm version 0.0.7 --no-git-tag-version` with the new number, and add it to `CHANGELOG.md`.
2. Merge into `main`. `publish.yml` runs the Linux tests, then publishes to both stores. A version that is already in a store is skipped.

Both stores use trusted publishing, so no token goes in the repository. Never paste one in a chat.

## Good to know
- The exit code event needs VS Code 1.93. Keep `engines.vscode` and `@types/vscode` on the same version.
- The path of the sound file goes to the player in the `AOOO_SOUND` variable, so special characters in it cannot break the command.
- If a failed command stays silent, check the shell's startup files first. Anything that changes `PROMPT_COMMAND` can hide exit codes from VS Code. The kitty greeting in sakura-dotfiles did this.

## Open
- Nobody has confirmed the real sound on Windows.
- Open VSX rejects the publish job until its trusted publisher is added: `SengQT`, `AoooTerminalErrorSound`, `publish.yml`, no environment.

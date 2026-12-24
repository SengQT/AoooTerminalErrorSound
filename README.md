# Aooo Terminal Error Sound

Plays the Chowayo pumpkin's "Aooooo!" when a command fails in the VS Code terminal.

<img src="media/icon.png" width="128" alt="The Aooo icon" />

## Install
In VS Code, open **Extensions** (`Ctrl+Shift+X`), search for `Aooo Terminal Error Sound` and click **Install**. It is on the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=sengqt.aooo-terminal-error-sound) and [Open VSX](https://open-vsx.org/extension/SengQT/aooo-terminal-error-sound). It needs VS Code 1.93 or newer.

On Linux, also install `mpg123` or `ffmpeg`, which play the sound. Windows and macOS use what they already have.

## Try it
Open the terminal in VS Code and type something wrong:

```sh
this-is-a-typo
```

You hear the howl and see a message with the exit code. To hear it without an error, press `Ctrl+Shift+P` and run **Aooo: Play Chowayo Sound**.

## Turn the sound off
Open Settings (`Ctrl+,`), search for `aooo` and untick **Enable Sound**. The error message still shows. To stop both, disable the extension.

## If something is off
- **A message but no sound:** check that **Enable Sound** is ticked and your volume is up. On Linux, check that `mpg123` or `ffplay` runs in a terminal.
- **Nothing at all:** the extension needs VS Code's shell integration to see each command. Check that `terminal.integrated.shellIntegration.enabled` is on. Without it, you only hear the howl when the terminal itself closes with an error.
- **It howls when nothing is wrong:** some commands use a failure code for a normal answer. For example, `grep` does it when it finds nothing.

It only works in the terminal inside VS Code, not in other terminal apps.

## What was tested
The automated tests pass on Linux, Windows and macOS. The real player also ran without an error on Linux and macOS. On Windows, playing the sound is not confirmed. If it does not work for you, [open an issue](https://github.com/SengQT/AoooTerminalErrorSound/issues).

## Work on it
Run `npm install`, open the folder in VS Code and press `F5`. Run the tests with `npm test`. Changes in each version are in the [changelog](CHANGELOG.md).

To release a version, change `version` in `package.json` and merge it into `main`. GitHub then publishes it.

## Licence
[MIT](LICENSE)

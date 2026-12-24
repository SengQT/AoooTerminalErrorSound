# Change Log

All notable changes to the "AoooTerminalErrorSound" extension will be documented in this file.

Check [Keep a Changelog](http://keepachangelog.com/) for recommendations on how to structure this file.

## [0.0.7]

- Rewrite the README: shorter, and it says what was tested on each system

## [0.0.6]

- Require VS Code 1.93 or newer, the first version with the terminal exit code API this extension uses
- Show a warning when the sound cannot be played, and handle install paths with special characters
- Play the sound once, not twice, when a terminal is closed with `exit` after a failed command
- Correct the README: on Linux the sound needs `mpg123` or `ffplay`
- Add automated tests and repair linting

## [0.0.1]

- Initial release
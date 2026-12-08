# Software Testing Course Project
[![Coverage Status](https://coveralls.io/repos/github/EinoVatto/software-testing-course/badge.svg?branch=main)](https://coveralls.io/github/EinoVatto/software-testing-course?branch=main)

## Introduction

This repository is part of the COMP.SE.200 – Software Testing course (2026–2027) at Tampere University. The project focuses on creating a test plan and unit tests for a utility library intended for use in a fictional e-commerce frontend.

The project is divided into two parts:
- **Part 1:** Prepare the testing plan and its documentation.
- **Part 2:** Implement unit tests and a continuous integration (CI) workflow for selected utility functions in the `src/` directory.

The unit tests are located in the `test/` directory.

## CI workflow

Unit tests are automatically run by GitHub Actions when relevant changes are pushed to the `main` branch or when a pull request targeting main is opened or updated. The workflow is triggered only when changes affect the paths specified in its configuration, including source files, tests, package files, or workflow configuration.

The workflow (`.github/workflows/run-unit-tests.yml`) performs the following steps:

1. Checks out the repository.
2. Sets up Node.js 24 and enables npm dependency caching.
3. Installs dependencies using `npm ci`.
4. Runs the unit tests and generates coverage reports using `npm run test:coverage`.
5. Uploads the LCOV coverage report to Coveralls.
6. Archives the coverage and Mochawesome reports as GitHub Actions artifacts.

The workflow provides automated test validation for both direct pushes to `main` and pull requests targeting `main`, helping identify failing tests before changes are merged.

## Project structure

```text
.
├── .github/
│   └── workflows/
│       └── run-unit-tests.yml
├── src/                     # Utility functions under test
├── test/                    # Unit test suites
├── coverage/                # Generated coverage reports
├── mochawesome-report/      # Generated test reports
├── package.json
├── package-lock.json
├── README.md
└── ORIGINAL_README.md
```

The `coverage/` and `mochawesome-report/` directories are generated when the tests are run; they are not required to be present in the repository beforehand.

## Requirements

The project was developed and tested with the following versions:

- Node.js: 24.8.0
- npm: 11.6.0
- Git: 2.43.0

Other compatible versions may work, but the versions above are the ones used during development.

## Installation and running tests

Clone the repository:

```bash
git clone https://github.com/EinoVatto/software-testing-course.git
```

Move into the project directory:

```bash
cd software-testing-course
```

Install the dependencies:

```bash
npm install
```

### Run tests with coverage

```bash
npm run test:coverage
```

This command runs the unit tests and generates coverage reports. The reports are available in:

- `coverage/` — HTML and LCOV coverage reports
- `mochawesome-report/` — Mochawesome test report

### Run tests without coverage

```bash
npm test
```

This runs the unit tests and generates the Mochawesome report in `mochawesome-report/`, without generating a coverage report.

# How to release Design Factory

## Introduction

This is a step-by-step guide on how to release a new version of Design Factory.  
The release is made of five steps:

1. update the **changelog and release notes**
2. prepare the **release branch**
3. launch the **GitHub Release** workflow
4. deploy the demo site
5. share the news

## Changelog and release notes

> [!NOTE]
> This step is not necessary when creating a **next** version.

Create a PR that updates both release documents:

- Update the root **CHANGELOG.md**, linking every commit to be released. Update the header with the release version
  and date, and group commits under clear descriptions when relevant (for example, development dependencies).
- Create a Markdown file named after the release version under
  **projects/portal/portal-app/pages/whats-new/release-notes/**, for example
  **release-notes/22.0.0.md**. Merge the development and design release notes into this single user-facing
  document, remove duplicated information, and include relevant migration guidance and documentation links.

## Branch

> [!NOTE]
> This step is necessary only for major and minor releases.

[Create a branch](https://github.com/AmadeusITGroup/design-factory) from main with branch name **release/x.y** where **x** and **y** represent the major and the minor of the new release.

## GitHub Release workflow

The **Release** workflow includes three parameters:

- the branch to run the workflow on
- the Design Factory version
- a checkbox **For production site**

The branch decides which source code (library and demo) to build and potentially publish.

When present, the Design Factory version will trigger a publication on npm.  
If the version includes a `next`, it will be published with a tag `next`.  
Once the Release workflow is finished, you can check the presence of the npm package [on the npm website](https://www.npmjs.com/package/@design-factory/design-factory?activeTab=versions).

The checkbox **For production site** allows to publish on the root folder of gh-pages. It should **only** be `true` if the workflow is run on the last release branch.

## Share the news

Make sure to create a [GitHub Release](https://github.com/AmadeusITGroup/design-factory/releases) using
only the development release notes. The merged development and design release notes are for the portal.  
Announce the news to the world (DF Teams Channels and so on).

## Through examples

Let's say the latest version of Design Factory was 21.0.1.  
The github repo should have the following branches:

- main
- release/21.0
- release/20.0
- release/19.0

### Create a next version of DF 22

If we want to create in advance a version of DF 22 and allow our users to provide feedback, we only need to:

- update the **CHANGELOG.md** and create **release-notes/22.0.0-next.0.md** by merging the development and design
  release notes
- launch the **GitHub Release** workflow on branch `main` with version `22.0.0-next.0`

It will create npm packages 22.0.0-next.0 that can be used by our users.

We can then create a [GitHub Pre-Release](https://github.com/AmadeusITGroup/design-factory/releases) and describe the content of this next version.

### Create a DF 22 major version

This will include the full process! We have to:

- make sure the **CHANGELOG.md** and versioned, merged development and design release notes are properly filled
- make sure the release notes links are up-to-date
- create a release branch `release/22.0` from `main`
- launch the **GitHub Release** workflow on branch `release/22.0` with version `22.0.0` and checking the checkbox `For production site`
- Create a [GitHub Release](https://github.com/AmadeusITGroup/design-factory/releases) 22.0.0
- Announce to the world 🎉

### Create a DF 21.1 minor version

Process is similar:

- make sure the **CHANGELOG.md** and versioned, merged development and design release notes are properly filled
- create a release branch `release/21.1`
  - either directly from `main`
  - or from `release/21.0` including specific commits that were merged on `main`
- launch the **GitHub Release** workflow on branch `release/21.1` with version `21.1.0` and checking the checkbox `For production site`
- Create a [GitHub Release](https://github.com/AmadeusITGroup/design-factory/releases) 21.1.0
- Announce to the world 🎉

### Create a DF 21.0.2 patch version

- make sure the **CHANGELOG.md** and versioned, merged development and design release notes are properly filled (on
  `main` and `release/21.0` branches)
- launch the **GitHub Release** workflow on branch `release/21.0` with version `21.0.2` and checking the checkbox `For production site`
- Create a [GitHub Release](https://github.com/AmadeusITGroup/design-factory/releases) 21.0.2

### Create a DF 20.0.1 patch version

- make sure the **CHANGELOG.md** and versioned, merged development and design release notes are properly filled (on
  `main` and `release/21.0` branches)
- launch the **GitHub Release** workflow on branch `release/20.0` with version `20.0.1` and **do not** check the checkbox `For production site`
- Create a [GitHub Release](https://github.com/AmadeusITGroup/design-factory/releases) 20.0.1

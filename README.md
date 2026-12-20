# H5P RowPapiJo

Row Papi Jo (`H5P.RowPapiJo`), version 1.0.0, is a non-runnable
(`runnable: 0`) library that organizes interactive content into up to four
columns in one row. This derivative provides a separate Papi Jo identity,
uses RowColumn Papi Jo for its columns and includes French authoring labels.

## Upstream origin

Based on [H5P.Row](https://github.com/h5p/h5p-row), version 1.3.0 (tag `1.3.0`),
at exact baseline commit
[`33b907a0e234ae10da7ae28b8eab9662b1baa393`](https://github.com/h5p/h5p-row/commit/33b907a0e234ae10da7ae28b8eab9662b1baa393).

The upstream semantics hierarchy, four-column limit, width settings and
declared Core API requirement (1.24) are preserved. Column width algorithms,
responsive breakpoints and CSS declarations retain their upstream behavior.
Runtime score, answer, xAPI, reset, solution and resize contracts are retained,
with the attachment and saved-state corrections described below.

## Customized dependency and Core API compatibility

The column library option is `H5P.RowColumnPapiJo 1.0`, replacing
`H5P.RowColumn 1.3`. Its identity was verified against
`../papi-jo-h5p-rowcolumn/library.json`: machine name `H5P.RowColumnPapiJo`,
version 1.0.0, `runnable: 0` and Core API requirement 1.28.

Although RowPapiJo retains its own declared requirement of Core API 1.24,
using the customized column dependency requires a host supporting at least
Core API 1.28. Selected child activities may impose additional requirements.

Original author: Joubel. The original LICENSE file and complete MIT attribution
below are preserved.

## Presave and runtime compatibility

`presave.js` registers `H5P.RowPapiJo` and processes each selected column at
`columns[i].content` through `H5PEditor.Presave`. The selected
`H5P.RowColumnPapiJo` handler delegates to its child activities. Integer column
maximum scores are summed numerically, the total is validated and the finished
callback receives `{maxScore: total}`. Activities without a registered presave
handler contribute zero under the H5P API. Incomplete columns without a usable
library name or parameter object are skipped. Invalid top-level semantics,
column/child validation errors and invalid totals still propagate.

Runtime also skips incomplete columns before creating instances. State
restoration uses compact instance indexes, matching state saving. Saving
rebuilds the state slots for current instances, removing stale entries from
removed columns and from columns without a state method while preserving other
parent state properties. Already attached columns are marked as attached so
reattaching the Row does not call their attach methods again.

Focused Node checks use the installed H5P Presave API and EventDispatcher and
the actual sibling RowColumnPapiJo presave handler. They cover multi-column
delegation, mixed scored/non-scored activities, incomplete entries, validation
errors, attachment, state indexes and the retained runtime contracts. DOM and
leaf activities are test doubles; live editor/browser integration remains to
be verified. Correct child presave registration is still required for accurate
scores; missing handlers are treated as non-scored by H5P.

The installed `H5P.DragQuestionPapiJo 1.14` and `H5P.QuestionSetPapiJo 1.23`
presave files still register `H5P.DragQuestion` and `H5P.QuestionSet`,
respectively. These registrations are outside this repository's scope and can
cause zero maximum scores when the customized names have no registered handler.

## CSS isolation and parent integration

The attached root retains `h5p-row` and adds `h5p-row-papijo`. The wrapper,
column containers and fixed-width marker retain `h5p-row-wrapper`,
`h5p-row-content` and `h5p-row-content-fixed-width`; no DOM relationships change.
Every stylesheet rule is scoped to the dedicated root's direct wrapper or that
wrapper's direct column containers. This prevents RowPapiJo rules from reaching
official Row instances, including ones nested inside its columns. The `:where()`
scope preserves each upstream selector's specificity.

All CSS declarations are unchanged: Flexbox, automatic and percentage widths,
the 480px stacking breakpoint, spacing and overflow behavior are preserved,
including the existing narrow-screen width override. No theme colors, fonts,
backgrounds, density settings or resets are introduced.

Source review confirms that the preserved containers allow RowColumnPapiJo and
ColumnPapiJo styling to keep applying to their own structures. InteractiveBookPapiJo
continues to see the same `h5p-column-content` descendants used for section IDs
and navigation. Appearance Manager can continue applying inherited theme
variables and density through an eligible enclosing parent; RowPapiJo adds no
independent theme root or overrides.

Other libraries' unscoped rules can still reach the preserved shared classes.
Verify stylesheet order, nested official/custom rows, Book section navigation
and fullscreen, responsive layout and Appearance Manager theme/density behavior
during Page Papi Jo integration. Browser testing is deferred to that phase;
this source review does not establish rendered compatibility.

## License

(The MIT License)

Copyright (c) 2020 Joubel AS

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

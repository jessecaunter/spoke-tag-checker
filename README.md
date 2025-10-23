# Tag Checker

Validates HTML-like tag nesting in text paragraphs.

## Installation

```
npm install
```

## Run Tests

```
npm test
```

Test cases include the 5 sample inputs from the problem specification plus 3 additional edge cases.

## Usage

```typescript
import { checkTags } from "./src/tagChecker";

console.log(checkTags("<B>Bold text</B>"));
// Output: "Correctly tagged paragraph"
```

## Problem Description

Checks that tags in a paragraph are correctly nested with no missing or extra tags. Valid tags are single uppercase letters enclosed in angle brackets (e.g., `<B>` for opening tag, `</B>` for closing tag).

## Algorithm

Uses a stack-based approach:

- Opening tags push to stack
- Closing tags must match top of stack
- Invalid tag formats are ignored

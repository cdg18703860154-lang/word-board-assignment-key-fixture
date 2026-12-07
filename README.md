# Recognize repeated word-board assignments

Use `assignmentKey` to recognize when a player checks the same board after rearranging words within a region. The function validates a full assignment against the declared regions and word bank. The same words in the same regions produce the same key in any display order. Moving a word to another region changes the key. Incomplete boards, unknown words, and words assigned more than once raise an error before a check can be recorded.

```js
import { assignmentKey } from './assignment-key.mjs';

const layout = {
  regionIds: ['north', 'south'],
  wordIds: ['Dax', 'Fim', 'Jor', 'Tov'],
  slotsPerRegion: 2,
};
const key = assignmentKey({ north: ['Fim', 'Dax'], south: ['Jor', 'Tov'] }, layout);
const reordered = assignmentKey({ south: ['Tov', 'Jor'], north: ['Dax', 'Fim'] }, layout);
console.log(key === reordered); // true
```

Store seen keys for the current puzzle and reset that collection when a different puzzle opens. The return value describes placement only. A separate checker can use the placement to score the board or lock correct regions.

## Run the fixture

Use Node.js 18 or newer. From this directory, run:

```sh
node --test assignment-key.test.mjs
```

## Source context

The Daily Word Links practice guide describes checking a full board and treating the same assignments in a different within-region order as a repeat. This standalone example illustrates that rule using invented IDs and an original implementation. The published files cover assignment validation and equivalence. [Daily Word Links practice guide](https://hiddenlayerlabs.org/guide/#practice-guide)

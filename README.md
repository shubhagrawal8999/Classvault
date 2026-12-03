# ClassVault

A study space for class notes and important questions.

## Run locally

```sh
npm install
npm run dev
```

## Add notes and important questions

Subjects and important-question content are in [`src/content.ts`](./src/content.ts).
For a simpler way to add notes, use the additional notes catalog below.

### Quick way to add a notes unit

You can add notes without editing the main TypeScript catalog:

1. Copy the PDF or DOCX into `public/materials/`.
2. Open [`src/additional-notes.json`](./src/additional-notes.json) and add an entry
   under the subject's ID:

   ```json
   {
     "physics": [
       {
         "id": "unit-3-notes",
         "title": "Unit 3: Example topic",
         "fileName": "unit-3-notes.pdf",
         "pageCount": 12
       }
     ]
   }
   ```

   Subject IDs are `physics`, `c-programming`, `bee`, `mathematics-1`, and
   `engineering-drawing`. Add another object to the existing array if that
   subject already has entries. The note `id` must be unique within its subject,
   and `fileName` must match the file in `public/materials/`. `pageCount` is
   optional. Add `topicId` only when linking the note to an existing questions
   topic.

3. Run `npm run build`, then commit and push the changes to publish them.

### Add important questions

For question topics and answers, add a unit to the subject's `units` list in
[`src/content.ts`](./src/content.ts):

```ts
{
  id: 'unit-3',
  title: 'Unit 3: Example topic',
  noteId: 'unit-3-notes',
  questions: [
    {
      id: 'example-question',
      text: 'Write the question here.',
      marks: 4,
      priority: 2,
      answer: 'Write the answer here.',
    },
  ],
}
```

Keep question IDs unique within the subject. `noteId` is optional and should
match a note's `id` to add a link between the topic and its notes. Subjects with
no content yet are already listed and can be filled in the same way.

Run the build to check changes:

```sh
npm run build
```

## Deploy

Deploy to Vercel by importing the repository. The included [`vercel.json`](./vercel.json)
sets the build command/output directory and routes `/notes` and `/questions`
through the app shell, so direct links and page refreshes work.

- Build command: `npm run build`
- Publish/output directory: `dist`
# ClassVault

A study space for class notes and important questions.

## Run locally

```sh
npm install
npm run dev
```

## Add notes and important questions

All five subjects and their study content are kept together in
[`src/content.ts`](./src/content.ts). Each subject has a `notes` list and a
`units` list (the topics shown in Important questions). Add content to the
relevant subject; the Notes and Important questions pages update from this file.

### Add a note

1. Put the PDF or DOCX file in `public/materials/`.
2. Add an item to that subject's `notes` list:

   ```ts
   {
     id: 'unit-3-notes',
     title: 'Unit 3: Example topic',
     fileName: 'unit-3-notes.pdf',
     pageCount: 12,
     topicId: 'unit-3',
   }
   ```

   `id` must be unique within the subject, and `fileName` must match the file
   in `public/materials/`. `pageCount` and `topicId` are optional.

### Add an important-question topic

Add a topic to that subject's `units` list and add questions to it:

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
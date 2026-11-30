# TypeScript brands and guards: chat transcript

## User

how to use brands / guards to  validate and brand actors and resources
so later only some intersections or unions are allowed with certain operations - simple example

## Assistant

In TypeScript, a **brand** marks a value as having passed a check. A **type guard** performs that check and narrows the type. You can then define which combinations an operation accepts.

```ts
type Brand<T, Name extends string> = T & {
  readonly __brand: Name;
};

type Actor = {
  id: string;
  role: "reader" | "editor";
};

type Document = {
  id: string;
  ownerId: string;
  title: string;
};

type Editor = Brand<Actor, "Editor">;
type OwnedDocument = Brand<Document, "OwnedDocument">;

// Checks an actor and narrows its type.
function isEditor(actor: Actor): actor is Editor {
  return actor.role === "editor";
}

// Checks a resource relative to a particular actor.
function isOwnedBy(
  document: Document,
  actor: Actor,
): document is OwnedDocument {
  return document.ownerId === actor.id;
}

function updateDocument(
  actor: Editor,
  document: OwnedDocument,
  title: string,
): void {
  document.title = title;
}
```

Use the guards before calling the operation:

```ts
const actor: Actor = { id: "u1", role: "editor" };
const document: Document = {
  id: "d1",
  ownerId: "u1",
  title: "Original",
};

if (isEditor(actor) && isOwnedBy(document, actor)) {
  updateDocument(actor, document, "Updated"); // OK
}

// updateDocument(actor, document, "Updated");
// Error: Actor is not an Editor, and Document is not an OwnedDocument.
```

The intersection in `Brand<T, Name>` adds a compile-time marker to `T`. A union can express alternative capabilities:

```ts
type Admin = Brand<Actor, "Admin">;
type CanManageDocuments = Editor | Admin;

function openManagementScreen(actor: CanManageDocuments): void {
  console.log(actor.id);
}
```

**Important limitation:** `OwnedDocument` does not remember *which actor* owns it. You could validate a document against one actor and pass it with another editor. For a relationship-dependent operation, validate the pair together and perform the operation through that checked pair:

```ts
type EditAccess = Brand<
  { actor: Actor; document: Document },
  "EditAccess"
>;

function getEditAccess(
  actor: Actor,
  document: Document,
): EditAccess | null {
  if (actor.role !== "editor" || document.ownerId !== actor.id) {
    return null;
  }

  return { actor, document } as EditAccess;
}

function updateWithAccess(access: EditAccess, title: string): void {
  access.document.title = title;
}

const access = getEditAccess(actor, document);

if (access) {
  updateWithAccess(access, "Updated safely");
}
```

Brands help prevent accidental misuse in typed code; they are not a security boundary. Type assertions can bypass them, and mutable roles or ownership can change after validation. For actual authorization, check trusted actor and resource data on the server when the operation runs.

## User

save this whole chat to ./docs

Context: `projects/g1-api/src/main.ts`

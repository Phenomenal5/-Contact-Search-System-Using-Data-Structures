# Contact Search System Using Data Structures

A simple contact management project built with JavaScript to demonstrate how core data structures can solve a practical problem.

This project stores contacts in a **doubly linked list** for forward and backward traversal, uses a **hash table (`Map`)** for fast exact-name lookup, and applies **naive substring matching** to search contact names by keyword.

## Project Objectives

The system is designed to:

- Add contacts with a name and phone number
- Search contacts by keyword using substring matching
- Search contacts by exact name using a hash table
- Display all contacts in forward order
- Display all contacts in backward order

## Data Structures Used

### 1. Contact Class

Represents a single contact with:

- `name`
- `phone`

### 2. Doubly Linked List

Each contact is wrapped inside a node that contains:

- `prev`
- `next`
- `contact`

This makes it possible to:

- Traverse from head to tail
- Traverse from tail to head
- Preserve insertion order

### 3. Hash Table

The project uses JavaScript's built-in `Map` as a hash table to support quick name-based lookup.

## How the Project Works

The main logic is organized into these parts:

- `Contact`: creates contact objects
- `Node`: creates linked list nodes
- `DoubleLinkedList`: manages adding and displaying contacts
- `naiveSubstringSearch(text, pattern)`: checks whether a keyword exists inside a contact name
- `ContactManager`: combines the linked list and hash table into one manager

When a contact is added:

1. A `Contact` object is created.
2. The contact is added to the doubly linked list.
3. The same contact information is stored in the hash table for faster exact lookup.

## Current Implementation

The current `app.js` version works as a **demo script**:

- It creates a `ContactManager`
- It adds sample contacts directly in code
- It runs keyword searches
- It runs exact-name lookup
- It displays contacts forward and backward

This means the project already demonstrates the required data structures and search logic, even though it does not yet use an interactive menu prompt.

## Files

- [app.js](./app.js): main JavaScript implementation
- [app.py](./app.py): currently empty placeholder
- [README.md](./README.md): project documentation

## Example Features Demonstrated

Sample contacts added in `app.js`:

- `Abdullahi`
- `Jimab Abdullahi`
- `Phenomenal`

Sample operations performed:

- Search by keyword: `"ome"`
- Search by keyword: `"Abdul"`
- Search by exact name
- View all contacts forward
- View all contacts backward

## How to Run

Make sure you have [Node.js](https://nodejs.org/) installed, then run:

```bash
node app.js
```

## Learning Outcomes

This project is a good example of how to combine:

- **Linked lists** for ordered traversal
- **Hash tables** for fast lookup
- **String matching** for flexible searching

It is a beginner-friendly data structures project that connects theory to a real-world use case.

## Note

In the current implementation, the exact-name search logic uses lowercase lookup while contacts are stored in the `Map` with their original name casing. Because of that, exact-name lookup may need a small adjustment if you want it to behave consistently for all inputs.

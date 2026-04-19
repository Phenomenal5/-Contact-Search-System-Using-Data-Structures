/*

Create a simple contact management system where users can:

Add contacts with names and phone numbers.
Search for contacts using a substring (string matching).
Quickly look up contacts by name using a hash table.
View contacts in both forward and backward order using a doubly linked list.
This project combines linked lists, string matching, and hash tables in a practical way.

Instructions
Instructions:

1.Define a Contact class with name and phone.

2.Store all contacts in a doubly linked list to allow forward/backward display.

3.Use a hash table (dictionary) to store contacts by name for quick lookup.

4.Implement a substring search function (using naive or KMP) to find names matching a given keyword.

5. Allow basic operations via a text menu:

Add contact
Search by keyword (substring match)
Search by name (hash table)
Display all contacts (forward & backward)
*/


// contact class
class Contact {
    constructor (name, phone) {
        this.name = name
        this.phone = phone
    }
}

// doubly linked list node class
class Node {
    constructor(contact) {
        this.prev = null
        this.contact = contact
        this.next = null
    }
}

// contact manager class
class DoubleLinkedList {
    constructor() {
        this.tail = null
        this.head = null
    }


    // add contact to the end of the list
    add(contact) {
        // create a new node with the contact
        const newNode = new Node(contact)

        // if the list is empty, set head and tail to the new node
        if (!this.head) {
            // update head and tail to the new node
            this.head = newNode
            this.tail = newNode
            return 
        }

        // otherwise, add the new node to the end of the list
        // update the current tail's next pointer to the new node
        this.tail.next = newNode
        // update the new node's prev pointer to the current tail
        newNode.prev = this.tail
        // update the tail pointer to the new node
        this.tail = newNode
    }

    // display contacts in forward order
    displayForward() {
        let current = this.head
        // traverse the list from head to tail
        while (current) {
            console.log(`Name: ${current.contact.name}, Phone: ${current.contact.phone}`)
            // move to the next node
            current = current.next
        }
    }

    // display contacts in backward order
    displayBackward() {
        let current = this.tail
        // traverse the list from tail to head
        while (current) {
            console.log(`Name: ${current.contact.name}, Phone: ${current.contact.phone}`)
            // move to the next node
            current = current.prev
        }
    }


    // return all contact as an array
    getAllContact() {
        let contacts = []
        let current = this.head

        while(current) {
            contacts.push(current.contact)
            current = current.next
        }
        return contacts
    }
}


/*
const contactList = new DoubleLinkedList()
contactList.add(new Contact("Jimba Abdullahi", "08107765432"))
contactList.add(new Contact("Phenomenal", "07012345678"))

console.log("Contacts in forward order:")
contactList.displayForward()
console.log("Contacts in backward order:")
contactList.displayBackward()



// hash table to store contacts by name for quick lookup
const table = new Map()
table.set("Jimba Abdullahi", "08107765432")
table.set("Phenomenal", "07012345678")

*/


// naive substring search function to find names matching a given keyword
function naiveSubstringSearch(text, pattern) {
    // loop through the text and check for a match with the pattern
    for (let i = 0; i <= text.length - pattern.length; i++) {
        let match = true

        // check if the pattern matches the text at the current position
        for (let j = 0; j < pattern.length; j++) {
            // compare characters in a case-insensitive way
            if (text[i + j].toLowerCase() !== pattern[j].toLowerCase()) {
                match = false
                break
            }
        }
        if (match) return true

    }
    return false
}
/*
console.log("Search for 'Abdullahi' in 'Jimba Abdullahi':", naiveSubstringSearch("Jimba Abdullahi", "Abdullahi")) // true
console.log("Search for 'phenomenal' in 'Phenomenal':", naiveSubstringSearch("Phenomenal", "phenomenal")) // true
console.log("Search for 'abc' in 'Jimba Abdullahi':", naiveSubstringSearch("Jimba Abdullahi", "abc")) // false
*/

// contact manager class to manage contacts using the doubly linked list and hash table
class ContactManager {
    constructor() {
        this.list = new DoubleLinkedList()
        this.table = new Map()
    }

    //  add a contact to the manager
    addContact(name, phone) {
        const contact = new Contact(name, phone)

        // add the contact to the doubly linked list
        this.list.add(contact)
        // add the contact to the hash table for quick lookup
        this.table.set(name, phone)

        console.log('Contact Added:', contact)
    }

    // search for contacts by name using the hash table
    searchByKeyword(keyword) {
        const contacts = this.list.getAllContact()

        let found = false
        for (let contact of contacts) {
            if (naiveSubstringSearch(contact.name, keyword)) {
                console.log(`Found: Name: ${contact.name}, Phone: ${contact.phone}`)
                found = true
            }
        }
        if (!found) {
            console.log(`No contacts found matching keyword: ${keyword}`)
        }
    }

    searchByName(name) {
        const contact = this.table.get(name.toLowerCase())

        if (contact) {
            console.log(`Found: Name: ${name}, Phone: ${contact}`)
        } else {
            console.log(`Contact not found: ${name}`)
        }
    }

    viewForward() {
        this.list.displayForward()
    }

    viewBackward() {
        this.list.displayBackward()
    }
}



const manager = new ContactManager()

manager.addContact("Abdullahi", "08012345678")
manager.addContact("Jimab Abdullahi", "07012345678")
manager.addContact("Phenomenal", "08199911132")

manager.searchByKeyword("ome")
manager.searchByKeyword("Abdul")

manager.searchByName("Abdullahi")

manager.viewForward()

manager.viewBackward()
// Our initial queue of support tickets
// Each ticket is an object with an ID, customer, and issue.
let ticketQueue = [
  { id: 'TKT-001', customer: 'Alice', issue: 'Login issue' },
  { id: 'TKT-002', customer: 'Charlie', issue: 'Billing question' },
  { id: 'TKT-003', customer: 'Bob', issue: 'Slow performance' },
];

console.log('--- Initial Queue ---');
console.log(ticketQueue);

// 1. A high-priority ticket comes in! Add it to the FRONT. (unshift)
console.log('\n--- 1. Using unshift() ---');
let newTicket = { id: 'TKT-004', customer: 'Zelda', issue: 'CRITICAL: Server down' };
let newLength = ticketQueue.unshift(newTicket);
console.log(`Ticket for Zelda added. New queue length: ${newLength}`);
console.log('Queue is MUTATED:', ticketQueue);

// 2. Time to work. Let's process the FIRST ticket in the queue. (shift)
console.log('\n--- 2. Using shift() ---');
let beingProcessed = ticketQueue.shift();
console.log('Processing this ticket:', beingProcessed);
console.log('Queue is MUTATED:', ticketQueue);

// 3. Another team sends us their tickets. Let's merge them. (concat)
console.log('\n--- 3. Using concat() ---');
let otherTeamsTickets = [
  { id: 'TKT-005', customer: 'David', issue: 'Feature request' },
  { id: 'TKT-006', customer: 'Eve', issue: 'UI bug' },
];
let mergedQueue = ticketQueue.concat(otherTeamsTickets);
console.log('Original queue is UNCHANGED:', ticketQueue);
console.log('New merged array:', mergedQueue);
// For the rest of our work, let's use the full merged queue.
ticketQueue = mergedQueue;

// 4. Before adding a ticket, check if it already exists. (includes / indexOf)
console.log('\n--- 4. Using includes() & indexOf() ---');
let duplicateCheckTicket = { id: 'TKT-003', customer: 'Bob', issue: 'Slow performance' };
// NOTE: includes() with objects checks for reference, not value.
// It won't find the 'duplicate' unless it's the *exact same object*.
// A better way is to check by a unique property like 'id'.
const isTicketPresent = ticketQueue.some(ticket => ticket.id === 'TKT-003'); // A more advanced but correct way
console.log(`Is ticket TKT-003 in the queue? ${isTicketPresent}`); // true
const ticketIndex = ticketQueue.findIndex(ticket => ticket.id === 'TKT-003'); // findIndex is indexOf for objects
console.log(`Ticket TKT-003 is at index: ${ticketIndex}`); // 1

// 5. Let's reorder the queue to handle oldest tickets first. (reverse)
console.log('\n--- 5. Using reverse() ---');
ticketQueue.reverse();
console.log('Queue is MUTATED and reversed:', ticketQueue);

// 6. Now, sort the queue by customer name alphabetically. (sort - the "dangerous" way)
console.log('\n--- 6. Using sort() ---');
ticketQueue.sort((a, b) => {
  if (a.customer < b.customer) return -1;
  if (a.customer > b.customer) return 1;
  return 0;
});
console.log('Queue is MUTATED and sorted by customer:', ticketQueue);

// 7. A manager wants a preview of the next 2 tickets without changing the queue. (slice)
console.log('\n--- 7. Using slice() ---');
let reportPreview = ticketQueue.slice(0, 2);
console.log('The preview slice:', reportPreview);
console.log('Original queue is UNCHANGED:', ticketQueue);

// 8. Ticket TKT-003 for Bob was resolved by another team! Remove it from the middle.
// We also need to insert a new urgent ticket after Alice. (splice)
console.log('\n--- 8. Using splice() ---');
// First, find Bob's ticket index again in the sorted list.
let bobIndex = ticketQueue.findIndex(ticket => ticket.id === 'TKT-003');
// Remove 1 element at bobIndex
let removedItems = ticketQueue.splice(bobIndex, 1);
console.log('Removed ticket:', removedItems);
console.log('Queue is MUTATED after removing Bob:', ticketQueue);

// Now, find Alice's index to insert after her.
let aliceIndex = ticketQueue.findIndex(ticket => ticket.id === 'TKT-001');
let newUrgentTicket = { id: 'TKT-007', customer: 'Frank', issue: 'Security vulnerability' };
// At index (aliceIndex + 1), remove 0 items, and add the new ticket.
ticketQueue.splice(aliceIndex + 1, 0, newUrgentTicket);
console.log('Queue is MUTATED after inserting Frank:', ticketQueue);

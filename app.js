import { LibraryItem, DigitalResearchPaper, countAvailableItems } from './ResourceStore.js';
const library = [
    new LibraryItem(1, "Physical Book", true),
    new DigitalResearchPaper(2, "Digital Paper", false, "link.com/paper"),
    new DigitalResearchPaper(3, "Open Access Article", true, "link.com/article")
];
console.log(`Total available: ${countAvailableItems(library)}`);
library.forEach(item => {
    if (item instanceof LibraryItem) {
        item.getDetails();
    }
});

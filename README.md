# sponsor-shield 🛡️

brands try to screw creators over in the fine print. they bury "perpetual likeness rights" and "net-90 payment terms" on page 14 of a boring legal PDF. 

sponsor-shield is a local CLI tool that reads a sponsorship contract, parses the PDF, and uses AI to highlight every predatory clause before you sign it.

### why this exists
lawyers are expensive. getting screwed out of your own image rights is more expensive. 

### how to use it
```bash
# install globally
npm install -g sponsor-shield

# scan a contract
sponsor-shield scan ./shady-contract.pdf
```

### features
- **local parsing:** it rips the text out of the PDF locally using `pdf-parse`.
- **aggressive scanning:** it actively searches for exclusivity traps, terrible payment terms, and infinite usage rights.
- **human language:** it doesn't give you legal jargon, it just says "yo, they are trying to own your face forever on page 3."

mit license. don't get scammed.

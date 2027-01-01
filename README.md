Library API

This is my backend project for tracking books and members in a small library. I built it using Node.js, Express, MongoDB Atlas, and Mongoose.

What it does

• Add, view, update, and delete books (books and books id)
• Add, view, update, and delete members
• Checks required fields, published year, and email format before saving
• Blocks duplicate ISBNs and emails so the same record is not added twice
• Sends back error messages 
How I run it

 Install the packages

 Add a env file in the project folder with my MongoDB connection string:env

 Start the server

Test screenshots


Adding a book (POST /books)


Viewing books (GET /books)


Adding a member (POST /members)


Error check (400 / 404 / 409)

## Screenshots

![Screenshot 1](screenshot/1.png)
![Screenshot 2](screenshot/2.png)
![Screenshot 3](screenshot/3.png)
![Screenshot 4](screenshot/4.png)
![Screenshot 5](screenshot/5.png)

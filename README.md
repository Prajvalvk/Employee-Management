1. Project Structure
models/Employ.js: Defines the structure of an employee document in the MongoDB database.
public/style.css: Contains the CSS rules for styling the web application.
views/: This directory holds the Pug template files for rendering the different pages of the application.
layout.pug: The base template that defines the common structure (header, navigation) for all other pages.
index.pug: Displays a table of all employees.
new.pug: Provides a form to add a new employee.
edit.pug: Provides a form to edit an existing employee's details.
server.js: The main application file that sets up the Express server, connects to the database, and defines the routes.
2. Core Components
2.1 Employ.js (Mongoose Model)
Purpose: This file defines the schema for an employee. It tells Mongoose what fields an employee document should have and their data types.
Details:
It uses mongoose.Schema to create a new schema.
Fields:
Eid: Employee ID (Number)
Ename: Employee Name (String)
E_email: Employee Email (String)
E_phone: Employee Phone Number (Number)
E_gender: Employee Gender (String)
E_address: Employee Address (String)
module.exports = mongoose.model('Employ', employSchema);: This line exports the Employ model, making it available for use in other parts of the application (like server.js) to interact with the employ collection in MongoDB.
2.2 style.css (Styling)
Purpose: This file provides the visual styling for the web application, making it user-friendly and aesthetically pleasing.
Details: It includes CSS rules for:
General body styling (font, background).
Header and navigation bar.
Table styling for displaying employee data.
Form styling for input fields, labels, and buttons.
Hover effects for links and buttons.
2.3 Pug Templates (.pug files)
Purpose: Pug (formerly Jade) is a templating engine that allows you to write HTML in a more concise and dynamic way. These files define the structure and content of the web pages.

layout.pug:

Base Structure: This is the main layout file. All other Pug files extend this layout, meaning they inherit its basic structure.
Header: Contains the application title "Employee Management" and a navigation bar with links to "Home" (/) and "Add Employee" (/new).
block content: This is a placeholder where the content from other Pug files will be inserted.
index.pug:

Extends layout: Inherits the header and navigation from layout.pug.
Employee Table: Displays a table with columns for Eid, Ename, E_email, E_phone, E_gender, E_address, and Actions.
Looping through Employees: Uses each employ in Employe to iterate over the Employe array (passed from server.js) and create a table row (<tr>) for each employee.
Actions: For each employee, it provides "Edit" and "Delete" links.
"Edit" links to /edit/:id.
"Delete" links to /delete/:id and includes a JavaScript confirm dialog for user confirmation.
new.pug:

Extends layout: Inherits the header and navigation.
Add Employee Form: Provides a form with input fields for Eid, Ename, E_email, E_phone, E_gender, and E_address.
Form Submission: The form action is /create and the method is POST, which means when submitted, the data will be sent to the /create route in server.js.
edit.pug:

Extends layout: Inherits the header and navigation.
Edit Employee Form: Similar to new.pug, but the input fields are pre-filled with the existing employee's data (value=employ.Eid, etc.).
Form Submission: The form action is /update/:id (where :id is the employee's ID) and the method is POST. This sends the updated data to the /update route.
2.4 server.js (Backend Logic)
Purpose: This is the heart of the application. It handles HTTP requests, interacts with the MongoDB database, and renders the Pug templates.

Setup:

express: The web framework for building the API.
mongoose: An ODM (Object Data Modeling) library for MongoDB, making it easier to work with the database.
path: Node.js built-in module for working with file paths.
Employ model: Imports the Employ schema defined in models/Employ.js.
app = express(): Initializes the Express application.
PORT = 3000: Sets the port for the server to listen on.
Middleware:

app.use(express.urlencoded({ extended: true })): Parses incoming request bodies with URL-encoded payloads (data from HTML forms).
app.use(express.static('public')): Serves static files (like style.css) from the public directory.
app.set('view engine', 'pug'): Sets Pug as the templating engine.
app.set('views', path.join(__dirname, 'views')): Specifies the directory where Pug template files are located.
Database Connection:

mongoose.connect('mongodb://localhost:27017/employ', ...): Connects to a MongoDB database named employ running on localhost at port 27017.
Includes useNewUrlParser and useUnifiedTopology for modern Mongoose connection options.
Logs success or failure messages to the console.
Routes (API Endpoints):

app.get('/') (Home Page - Read All Employees):

Functionality: Fetches all employee records from the database.
Database Interaction: await Employ.find() retrieves all documents from the employ collection.
Rendering: Renders the index.pug template, passing the retrieved employees as Employe.
app.get('/new') (Add New Employee Form):

Functionality: Displays the form for adding a new employee.
Rendering: Renders the new.pug template.
app.post('/create') (Create New Employee):

Functionality: Handles the submission of the "Add New Employee" form.
Data Processing:
req.body: Contains the data submitted from the form.
It specifically converts Eid and E_phone to Number type, handling cases where they might be empty or non-numeric.
Database Interaction: await Employ.create(data) saves the new employee data to the database.
Redirection: Redirects the user back to the home page (/) after successful creation.
app.get('/edit/:id') (Edit Employee Form):

Functionality: Displays the form to edit an existing employee.
Parameter: :id in the URL captures the ID of the employee to be edited.
Database Interaction: await Employ.findById(req.params.id) fetches the specific employee record by its ID.
Rendering: Renders the edit.pug template, passing the fetched employee data as employ.
app.post('/update/:id') (Update Existing Employee):

Functionality: Handles the submission of the "Edit Employee" form.
Parameter: :id in the URL identifies the employee to update.
Data Processing: Similar to /create, it processes Eid and E_phone to ensure they are numbers.
Database Interaction: await Employ.findByIdAndUpdate(req.params.id, data) finds the employee by ID and updates their information with the new data.
Redirection: Redirects the user back to the home page (/) after successful update.
app.get('/delete/:id') (Delete Employee):

Functionality: Deletes an employee record from the database.
Parameter: :id in the URL specifies the employee to delete.
Database Interaction: await Employ.findByIdAndDelete(req.params.id) removes the employee document from the database.
Redirection: Redirects the user back to the home page (/) after deletion.
Start Server:

app.listen(PORT, ...): Starts the Express server, making it listen for incoming requests on the specified PORT.
Logs a message indicating that the server is running and its URL.
3. How it Works Together
User Accesses Home Page: When a user navigates to http://localhost:3000/, the app.get('/') route in server.js is triggered.
Fetch Data: server.js queries the MongoDB database using the Employ model to get all employee records.
Render Table: The retrieved data is passed to index.pug, which then generates an HTML table displaying all employees.
Add Employee:
Clicking "Add Employee" navigates to /new, which renders new.pug (the add form).
Filling the form and submitting it sends a POST request to /create.
server.js receives the data, creates a new employee record in MongoDB, and redirects back to the home page, showing the newly added employee.
Edit Employee:
Clicking "Edit" for an employee navigates to /edit/:id, which fetches that specific employee's data and renders edit.pug with the form pre-filled.
Submitting the edited form sends a POST request to /update/:id.
server.js updates the employee's record in MongoDB and redirects back to the home page.
Delete Employee:
Clicking "Delete" for an employee sends a GET request to /delete/:id.
server.js deletes the employee from MongoDB and redirects back to the home page.

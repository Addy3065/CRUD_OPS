# REST : Represantational State Transfer :-
Rest in an architectural style that defines a set of constraints to be used for web services

RESTFUL APIs are used to perform **CRUD** operations
**CRUD**
* Create 
* Read
* update
* delete 

**CRUD OPERATIONS**:
* GET : retrieves resources
* POST : submits new data to server 
* PUT : updates existing data 
* PATCH : updates existing data partially 
* DELETE : removes data 


# Qoura Project :

**Resource** : its an object on which we will perform our crud operations on  
* resource -> post  

Operations : 
* view
* individual 
* edit
* delete 

## Creating RESTfull APIs
1. GET : /posts ---> to get data of all post (also called index page)
2. POST : /posts        ------>(to add a new post)
3. GET : /posts/:id     -----> to get one post 
4. PATCH (similar to put) : /posts/:id      ------> to update specific post 
5. DELETE (also called destroy path) : posts/:id        -----> to delete a specific post 

## 1 Get:
* 1 route to main (index page which displays all post)
* creating one template "index.ejs"

## 2 CREATE :
* TO add a new post 

* 2 routes 
1. serve the form   &nbsp;&nbsp;&nbsp;   &nbsp;&nbsp;&nbsp;   GET      &nbsp;&nbsp;&nbsp; &nbsp;&nbsp;&nbsp;    /posts/new
    * a form that takes input of user and the content 

2. Add the new post     &nbsp;&nbsp;&nbsp;   &nbsp;&nbsp;&nbsp;   POST  &nbsp;&nbsp;&nbsp;   &nbsp;&nbsp;&nbsp;     /posts
    * Post req that add a new post to index page 

**res.redirect(url)** : Read About this At express documentation 

## 3 View a particular post using id:
* assing Ids to existing posts and access them using a new template 

**But how to assign Ids to new post that we create ?** -----> **UUID**

### UUID
**university unique identifier** 
* it is a npm package 
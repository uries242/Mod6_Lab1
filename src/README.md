## PROJECT OVERVIEW
Module 6 Lab1 challenge was to Create a simple object-oriented Inventory Tracker using TypeScript. The tracker will distinguish between PhysicalProduct and DigitalProduct, calculate applicable taxes, and manage inventory using modules. This lab reinforced the key object-oriented programming concepts learned in the last lesson, including Inheritance, Encapsulation, Abstraction, and Polymorphism, while using TypeScript features such as type annotations and interfaces.


## Objectives
- Demonstrate the ability to use TypeScript with type annotations, interfaces, and object-oriented programming concepts to build a small yet functional object-oriented system.


## CHALLENGES
The challenge itself was relatively straightforward. Some of my challenges were with the initial project folder setup and keeping track of the module import and exports. Overall, the challenge was relatively straightforward once I conducted a thorough independent lesson review.  

Useful resources
Lesson 6 content


Critical Thinking Questions
1. How does TypeScript enforce type safety in this object-oriented program?
TypeScript achieves this through explicit type annotations on every property and parameter. 

2. How did inheritance reduce code duplication for PhysicalProduct and DigitalProduct?
Inheritance allows us to avoid writing duplicate code in other areas of our project. In this Lab, PhysicalProduct and DigitalProduct benefited from this as I was able to extend the Product class and call super(name, price, sku).

3. What are the benefits of using encapsulation and access modifiers (public, private, protected) in this context?
Access modifiers gave me better control and visibility over my class methods and properties. I was able to keep my code lean, and reduce its complexity in certain area.    

4. If you had to add a new type of product (e.g., a SubscriptionProduct), how would polymorphism make this extension straightforward?
Polymorphism makes adding a new product type, such as a Subscription Product, straightforward by allowing the new product to fit into the existing system architecture without requiring modifications to the existing code. 
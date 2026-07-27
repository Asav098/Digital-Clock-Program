# Digital Clock ⏰

A simple real-time digital clock built while following Bro Code's JavaScript tutorial series, with a dynamic background that shifts based on the time of day.

## About
This project was built as part of my JavaScript learning journey, focusing on core fundamentals like:
- The built-in `Date` object
- `setInterval()` for repeating updates
- Template literals for formatting strings
- Conditional logic to detect time-of-day ranges
- DOM manipulation to update content and styling dynamically

## How it works
JavaScript pulls the current hours, minutes, and seconds from the `Date` object every second using `setInterval()`, formats the time, and updates the DOM so the clock ticks in real time. Based on the current hour, the app also checks which time-of-day range it falls into (morning, afternoon, evening, or night) and dynamically updates the background to match — giving the clock a live, atmospheric feel.

## Features
- Real-time updating clock (hours, minutes, seconds)
- Dynamic background that changes with time of day:
  - 🌅 Morning
  - ☀️ Afternoon
  - 🌆 Evening
  - 🌙 Night

## Tech Stack
- HTML
- CSS
- JavaScript

## What I learned
- Working with the `Date` object to extract time values
- Using `setInterval()` to repeatedly run code at a fixed interval
- Writing conditional logic to categorize time ranges
- Dynamically updating CSS/background styles via JavaScript
- Formatting numbers (like adding leading zeros to single digits)

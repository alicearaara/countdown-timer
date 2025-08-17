# Countdown Timer

A modern and responsive timer application built with HTML, Tailwind CSS, and vanilla JavaScript. It allows users to set a countdown timer for hours, minutes, and seconds, and plays an alert sound when the time is up.

## Features

* **Custom Countdown:** Set a timer for any combination of hours, minutes, and seconds.
* **Clean & Responsive UI:** The user interface is designed to be intuitive and looks great on all devices, from mobile phones to desktops.
* **Timer Controls:** Easy-to-use controls to **Start**, **Stop**, and **Reset** the timer.
* **Audio Alert:** Plays a simple, pleasant alarm sound using `Tone.js` when the countdown finishes.
* **Visual Feedback:** Buttons and inputs are disabled/enabled appropriately to prevent incorrect interactions while the timer is running.
* **User Messages:** Provides clear feedback, such as "Time's up!" or "Please set a time greater than zero."

## Tech Stack

* **HTML5:** For the basic structure and content.
* **Tailwind CSS:** For utility-first styling and a responsive layout.
* **JavaScript (ES6+):** For all the timer logic and DOM manipulation.
* **Tone.js:** A Web Audio framework used to generate the alarm sound.

## File Structure

The project is organised into three separate files for clarity and maintainability:

```
/timer-app
|-- index.html      # The main HTML file
|-- style.css       # Custom CSS styles
`-- script.js       # JavaScript logic for the timer
```

## How to Use

1.  **Download the files:** Clone or download the `index.html`, `style.css`, and `script.js` files into a single folder.
2.  **Open in browser:** Open the `index.html` file in any modern web browser (like Chrome, Firefox, or Safari).
3.  **Set the time:** Enter the desired hours, minutes, and seconds in the input fields.
4.  **Start the timer:** Click the "Start" button to begin the countdown.

That's it! The timer will start, and you can use the "Stop" and "Reset" buttons to control it.
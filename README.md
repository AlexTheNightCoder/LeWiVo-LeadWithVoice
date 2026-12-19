# LeWiVo - Lead With Voice

# Description

## Try LeWiVo

Open Web Application: (https://alexthenightcoder.github.io/LeWiVo-LeadWithVoice/). 


## Current Project Status

LeWiVo is currently at the first public beta stage. 
The current version features chord generation, diatonic voice-leading, and support for suspended chords. 
The application is still being developed, so feedback, bug reports, and suggestions are welcome! 


## Introduction to the Idea 
As a beginner pianist and a songwriter, I found myself wondering one day, "could there be a tool that would help me write songs using a sophisticated principle I learned from music theory?".
I thought that it would be cool to have some kind of tool that could create a sophisticated chord progression (musical composition's "skeleton") out of thin air. Or, perhaps it would be better to say "out of some code and straight to the web page".
Now, what was it exactly that I wanted to create? 
The original idea was to create a simple Python program that would generate chord progressions by combining user input and a music theory principle. 
However, this tool is a separate web version, written in JavaScript. This version has also seen the first implementation of suspended (sus) chords support. 
In order to understand what kind of magic this tool does, it is important to understand a bit of music theory. 
As reflected in the project name, the tool uses voice-leading. What is it exactly?
In my understanding, it is the practice of changing chords by moving chord tones minimally from one chord to the next. To see in more detail how voice-leading is implemented in the program, please consult the Brief code logic description. 
This minimal movement creates a sense of flow in the music. It can connect seemingly unrelated chords and gently guide the song into more adventurous territories. 
However, the principle also makes those seemingly sophisticated musical ideas generally more predictable. 
Ultimately, what LeWiVo does is it allows the user to create a blueprint for a musical composition. A blueprint that is sophisticated and easy to understand, and potentially interesting to think about. 
With this tool, a musician can improvise or compose over the created chord progression to improve their skills and write more advanced music. 


## Ways in which you can use this tool
If you want to access the tool, simply open the GitHub Pages URL in your browser, and the browser will automatically display the web page. 
The simplest way of using the tool is choosing a root note and a scale together with a starting chord, clicking the "Generate" button to add the chosen chord to the results. You can feel free to choose any offered chord in the chord options part of the web interface. By clicking "Submit" button, you can submit the chord to the results column. Notice that when you do so, the tool automatically generates possible chords to transition to from the newly added chord. The same happens when you remove an existing chord by using the "Remove Last" button beneath the results column. When all chords are removed, all results and options are cleared. 
Practically, you can use the tool to interactively experiment with different chord progressions, which you can then play at your desired musical instrument, or in the digital format. For example, by adding chord tones as MIDI in a DAW. You can always come back to the previous chord to choose different options, and make the chord progression different.   


## Strengths
This web application features a user-friendly interface for using the tool more conveniently, compared to the original version using Python in a terminal window. 
One of the key strengths could be described as the ability to generate chord progressions continuously, adding or removing chords when desired. This way of implementing a chord generation tool provides a more interactive way of generating chord progressions. 
You may find the support for four different scales, including melodic minor, which uses the ascending/jazz melodic minor form, or harmonic minor, to be quite useful if you want to use more scales than simply major or (natural) minor.
The support for suspended chords significantly increases potential chord result variability, as well as musical versatility of this tool.
Given the interactive interface, and the support for less common scales like melodic minor together with suspended chords, you can decide how complex you want your chord progression results to appear.  
Lastly, the tool supports manually changing keys as you add more chords to the chord progression, which allows the user to use different scales and keys in their chord progressions, potentially making them more customizable. However, the tool currently does not label modulations automatically. 


## Limitations
What are the limitations of this tool? 
First of all, only 4 scales are currently supported. For more sophisticated music production, more scales can be implemented.
Secondly, the tool currently only uses triad chords (chords that have three different notes). There are many more complex chords in the musical world, but with voice-leading a lot can be done with the simplest chords. The available chord options become more varied if the user chooses to include suspended chords.  
Thirdly, note names in this version are fixed, which, from a musical point of view, could lead to misleading note names. However, the note names are still enharmonic to what could be displayed in a more appropriate way. For example, an F# major chord will have F#-Bb-Db as its notes, but a musician would write them as F#-A#-C#. Dynamic note names change in accordance to scales chosen and chords generated may be implemented in the future. 
Also, chromatic notes in chords are not supported, at least not yet. Not implementing them in this version was a deliberate choice. Please read the design choices section. 
It is important to note that this tool does not currently support saving chord progression results in ways other than copy-pasting them into somewhere you choose. Saving progression results as PDF could be added in the future. 
Lastly, this tool does not feature different registers for notes, and does not generate any music on its own. You are free as a musician to try the chord progressions at your instrument of choice. 


## Debated Design Choices
Were there debated design choices? 
With a tool this complex, of course there were many questions I had to ask myself when writing this tool. 
For example, I wanted to support a few of the most common scales in the world of music from the start instead of choosing basic major and (natural) minor. 
One of the most musically difficult choices I had to make was not using chromatic ("less predictable" and often "clashing") notes in chord generation, at least in the current version of this tool. Voice-leading itself supports that, but for the tool I deemed it rather impractical due to less predictable output, musically speaking. Chromatic voice-leading could be implemented in the future. 
Therefore, the notes from a chord move by exactly one scale degree and always stay within the given key. Moving chord tones by half step always would mean frequently getting out of key, which may produce undesirable chords with a clashing sound. 
An important design decision was to preserve the ordering of chord tones when generating candidates according to voice-leading. The result is different arrangements of the same pitch-class collection that can still be recognized as the same underlying chord while maintaining the positions of individual voices when transitioning between chords. Although this tool currently supports different individual voice positions within a chord, the current implementation does not contain octave registers and conventional chord inversions.  
Another successful decision was to derive chord quality from fixed intervals, which allows the tool to appropriately label chords in all currently supported scales, because the intervals by which they are named work the same everywhere. Deriving chord quality from a scale degree would mean having to write manually all possible qualities for every scale degree in every scale, which would make implementing additional scales more difficult and make code more prone to occasional errors in, for example, manually assigning the wrong quality for a given scale degree. 


## Feedback and bug reports

Feedback is welcome! 

Feel free to report bugs, suggest improvements, or share musical observations using the Project's GitHub Issues section. 

When reporting a bug, please include: 

- The selected scale and root note,
- Whether suspended chords were enabled, 
- The chord progression or sequence of actions, 
- What you expected to happen, 
- What actually happened, 
- Your browser and operating system. 


## File Description
The project currently utilizes one HTML file, one CSS file, and 5 JavaScript files. 
index.html displays the basic contents of the web page in your browser, as well as links to other related files form the project. 
styles.css uses styles on web page elements to make the web page look better in terms of design, and more user-friendly. It also optimizes mobile device experience of the web tool. 
Each JS file has its own function and role in the code. 
For example, main.js introduces the web page rendering functions and makes the web page interactive to display information in real time. 
notes-scales-data.js implements a set of notes and scale patterns that other files can use. 
scale-chords.js generates a scale based on the user input, as well as creates all potential triad chords for the scale, including suspended chords if enabled. 
quality-numeral.js introduces a couple functions that together work on properly modeling chord names and deriving their qualities, which are then displayed on the web page in a more user-friendly way for musicians than displaying the original code objects would be.
voice-leading-generation.js is a file that contains numerous functions that together work on gradually changing chords in accordance to diatonic voice-leading ideas.
For more information, you can view the files themselves. The functions and variables were named in such a way that would make the code more readable and understandable. 


## Brief code logic description 
Musical theory aside, what does the tool do from a programming point of view?
Basically, it initializes the most basic music theory elements (notes, scales, and chords specifically) and prompts the user for some input to use for the chords. 
The user then provides the scale root and the type of scale to create out of 4 currently supported, and chooses the first chord for the generated progression, as well as potentially chooses to include suspended (sus) chords. 
Then some magic happens with code. 
The program features continuous generation which allows to see all possible voice-leading-connected chords from the current chord and choose the next chord. Specifically, the program takes the current chord, moves individual chord tones by one scale degree up or down, allows one or two chord tones (voices) to move simultaneously, generates all possible transitions for a given chord instead of calculating and ranking every possible transition according to minimum total semitone movement, and always keeps the resulting pitches in the selected scale. 
The user may choose as many chords as they want, and the program dynamically displays possible next chord choices, as well as chord results in a consecutive order. 


## License

This project is licensed under the MIT License.
See the LICENSE file for details.

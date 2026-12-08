# Make a place (the checklist)

A place is finished when the pilot can play a scene in it without anyone touching it: the AI picks the place and writes blocks (« Sam looks at Justin », « Justin pulls over »); the place gives the seat, the pose, the camera and the sound. Done so far: 🚗 the car (3 variants), 🍺 the counter (1 variant). The data: `places.js` · the test scenes: `scenes.js` · the checks: `node places/tests.js` · the page: Écrire › 📍 Places.

## 1. What it forces

1. One line: what the place makes the people do (the car: side by side, the road ahead, so looking is a choice; nobody gets out while it moves). If you can't write it, the place is only a picture.
2. How you get out, and when you can't (a state that blocks the exit says why: « the car is moving »).
3. Its states (moving → parked; open). Which one it starts in.

## 2. What it covers

4. The worlds it covers, and the ones it doesn't (« not »). Nothing in the decor that pins a world it should not pin: no castle in the window if it has to do a western.
5. Its variants: the same seats and the same angles, another paint or another outside (the car: city at night, country road at night, highway by day). A variant never moves a seat.

## 3. The decor (drawn by code)

6. Only lines, at most 8 rectangles per decor. A sky = lines, a skyline = one polyline, a post = a rectangle.
7. The foreground (what is in front of the people: the car door, the counter's edge) is its own picture, over them.
8. If it moves: the outside in layers that loop (far = slow, near = fast), drawn the same way.

## 4. Seats and angles

9. The seats, named, in the order people take them (the driver first).
10. The camera angles. For each: where each seat is on screen (`[x, feet, height]` in the decor's pixels) and the depth order, near → far. The depth gives the look rule: someone further from the camera = you look « away » (the back of your head), nearer = « toward » (you turn to us).
11. The close-up: on whom, from which side (the car shows the face of the one further from the camera: shot / reverse shot).

## 5. Poses (the second angle)

12. The look table: for each direction (ahead / toward / away), which pose, by what they do (talk, listen, smile, angry…). The first pose the person has wins.
13. The sheets: 6 poses each, 3 × 2, green background. Say it is THE SECOND ANGLE (the semi-angled close: seated, leaning, cut at the belt or the chest) and where the body is cut, the same height in all 6 cells.
14. The references, in this order: 1 the art style (always the same), 2 the layout (a sheet already cut, with the 6 poses), 3 the prop if there is one (the mug: everyone gets the same one).

## 6. Actions and sounds

15. Its actions (what the AI writes with « does »): who can (a seat), when (a state), what it changes (a state, leaving, arriving), the body (a pose, or a look), the sound.
16. Its events (sounds that just happen: rain, a horn, a door).
17. A sound has no audio yet: it shows as a gray subtitle `[the door opens · it slams shut]`.
18. Moods and faces are not here: they come from another system (#30). Here, only what the body does in this place.

## 7. The test

19. One scene, written the way the AI writes it (blocks, no pose names, no camera), that uses ALL its actions and ALL its sounds, played with real pose sheets.
20. The checks (`places/tests.js`): the core plays every block; every pose of its sheets shows up; the look rule gives what the game's hand-made test gave; what it refuses, it says why (getting out of a moving car).
21. In the pilot's catalog (`catalogText()`): the AI sees it as PLAYABLE, with its seats, variants, actions and sounds.

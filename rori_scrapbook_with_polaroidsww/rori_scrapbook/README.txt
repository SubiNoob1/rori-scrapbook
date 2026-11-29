Rori's Funny Digital Scrapbook
===============================

WHAT'S NEW
- Gallery is generated from a list in script.js, so it can handle 50+ photos/videos.
- Added photo/video filters and item counts.
- Added the two images you uploaded as examples:
  * assets/space-cat.png
  * assets/sunset-dog.png
- Added funny sample captions.

OPEN IN VISUAL STUDIO CODE
1. Extract the ZIP.
2. Open VS Code > File > Open Folder > choose rori_scrapbook.
3. Install the Live Server extension (recommended).
4. Right-click index.html > Open with Live Server.

ADD 50+ PHOTOS OR VIDEOS
1. Copy your media files into the assets folder.
2. Open script.js and find the memories array at the very top.
3. Add one object per item. Examples:

   {
     type: "photo",
     src: "assets/photo-03.jpg",
     caption: "the day we lost the plot",
     note: "core memory"
   },
   {
     type: "video",
     src: "assets/clip-01.mp4",
     caption: "evidence of the chaos",
     note: "press play"
   }

4. Separate objects with commas. The last object in the array must NOT have a comma after it.
5. Save script.js. Live Server should refresh the page.

SUPPORTED MEDIA
- Photos: JPG, JPEG, PNG, WEBP, GIF
- Videos: MP4 and WEBM recommended
- Use type: "photo" for images and type: "video" for video files.
- Large videos may make the website slow to load. Compress videos before adding many.

CHANGE THE TEXT
- Edit the letter, headings, and section text in index.html.
- Edit each photo/video caption in the memories array in script.js.
- Change the hidden message in index.html.

BACKGROUND MUSIC
- Put an MP3 in assets named our-song.mp3.
- Press the music button on the website to start it (browsers require a click).

CUSTOMIZE THE DESIGN
- Edit style.css. The main color variables are near the top under :root.

NOTE
This is a front-end project using HTML, CSS, and JavaScript (not Java). It does not
need a database or a Java installation. The gallery list is manually maintained
in script.js; a normal webpage cannot automatically scan a local folder for files.


LATEST PERSONAL TOUCHES
- The uploaded crumpled-paper image is now the page background (softened behind the text).
- The space cat sample has a "HELLO RORI!" greeting label.
- The dog sample has a "FOR YOU, RORI" flower-delivery label and updated caption.
- To change these labels/captions, edit the first two entries in the memories array in script.js.


POLAROID PHOTO FRAMES (background)
- Twelve tilted Polaroid frames are scattered in the page background.
- Save your photos in the assets folder as polaroid-1.jpg ... polaroid-12.jpg
  (or use any filename and change the src in index.html).
- Change captions in index.html (the <figcaption> inside each .polaroid).
- Move or retilt a frame in style.css: .polaroid-1 to .polaroid-12 (left/right, top %, --tilt).
- Empty frames show "your photo here" until an image is found.
- Don't have 12 photos? Delete any <figure class="polaroid ..."> block you don't want in index.html.
- On small phones, some frames are hidden automatically to keep the page clean.

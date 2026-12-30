# FlashList 2.3.3: "Maximum update depth exceeded" when the container size keeps changing

**The resize here is forced.** `force-resize.patch` (applied on install) makes the container width
that `ViewHolderCollection` watches alternate by 0.01 on each of its own commits. It stands in for a
real container that never settles, so the behaviour of the render guard can be checked every time.

## Crash

    npm install
    npm start        # open on Android

## With the proposed guard

    patch -p1 < fix.patch
    npm start -- --clear

![Stock 2.3.3 on the left, with fix.patch on the right](screenshots/before-after.png)

Tested on a Samsung SM-G780F (Android 13) in a development build.

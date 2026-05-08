// createjs-renderer.js

/* exported CreateJSRenderer */

const CreateJSRenderer = {
    createContainer() {
        console.log("Renderer abstraction active");
        return new createjs.Container();
    },

    createBitmap(image) {
        return new createjs.Bitmap(image);
    },

    addChild(parent, child) {
        parent.addChild(child);
    },

    setChildIndex(parent, child, index) {
        parent.setChildIndex(child, index);
    }
};

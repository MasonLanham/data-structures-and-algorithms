"use strict";

class Node {
    constructor(val, left = null, right = null) {
        this.val = val;
        this.left = left;
        this.right = right;
    }
}

//Handles special case of root being null.
function treeMaxDepth(root) {
    if(root === null){
        return 0;
    }
    else{
        return DFSHelper(root);
    }
}

//Handles all cases where root is not null.
function DFSHelper(root){
    if(root === null){
        return -1;
    }
    else{
        return Math.max(DFSHelper(root.left), DFSHelper(root.right)) + 1;
    }
}

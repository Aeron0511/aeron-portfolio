import {json,isOpen,founderLeft} from '../_lib.js';
export const onRequestGet=async({env})=>json({open:isOpen(env),founderLeft:await founderLeft(env)});

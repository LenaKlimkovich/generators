export default function canIterate(arg) {
  if(arg === null || arg === undefined || typeof arg === "number"){
    return false;
  }
  if (typeof arg[Symbol.iterator] === "function") {
    return true;
  }
 
}

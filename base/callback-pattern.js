function diff(a, b, cb) {
  if (isNaN(a) || isNaN(b)) {
    cb("wrong argument passed", null);
  } else {
    var z = a - b;
    cb(null, z);
  }
}

diff(100, "wr", function (a, b) {
  if (a) {
    console.log(a);
  } else {
    console.log(b);
  }
});

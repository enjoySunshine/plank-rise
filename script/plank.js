var p2 = require('../src/p2.js');

function push(heights, position, shape) {
    var world = new p2.World({ gravity: [0, 0] });
    var ground = new p2.Body();
    ground.addShape(new p2.Heightfield({ heights: heights, elementWidth: 1 }));
    var body = new p2.Body({ mass: 1, position: position });
    body.addShape(shape);
    world.addBody(ground);
    world.addBody(body);
    world.step(1 / 60);
    var eqs = world.narrowphase.contactEquations;
    if (!eqs.length) {
        return 'none';
    }
    return eqs.map(function (c) {
        return c.normalA[0].toFixed(3) + ' ' + c.normalA[1].toFixed(3);
    }).join(' ');
}

console.log('flat ' + push([1, 1, 1, 1], [1.5, 1.2], new p2.Circle({ radius: 0.4 })));
console.log('rise ' + push([0, 1, 2, 3, 4], [1.5, 1.7], new p2.Circle({ radius: 0.4 })));
console.log('fall ' + push([4, 3, 2, 1, 0], [1.5, 2.3], new p2.Circle({ radius: 0.4 })));
console.log('box ' + push([0, 1, 2, 3, 4], [1.5, 1.6], new p2.Box({ width: 0.6, height: 0.6 })));

var post = new p2.Heightfield({ heights: [0, 1, 2, 3, 4], elementWidth: 1 });
console.log(
    'post ' +
    post.getClampedSegmentIndex([9, 0]) + ' ' +
    post.getClampedSegmentIndex([-2, 0]) + ' ' +
    post.getClampedSegmentIndex([2.2, 0])
);

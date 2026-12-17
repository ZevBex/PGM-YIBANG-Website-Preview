/* Reference shapes for the configurator. Local units are millimetres. */
(() => {
  'use strict';

  window.buildIronHead = function buildIronHead(type, mats) {
    const T = window.THREE;
    const group = new T.Group();
    const wedge = type === 'wedges';
    const putter = type === 'putter';
    const blade = new T.Group();
    let backTrim;
    group.add(blade);
    blade.rotation.x = -T.MathUtils.degToRad(putter ? 3 : wedge ? 50 : 28);

    function part(parent, geo, mat, x = 0, y = 0, z = 0) {
      const mesh = new T.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      parent.add(mesh);
      return mesh;
    }

    // Depth limits include the rolled edges. The striking plane faces +Z.
    function mill(path, back, front, bevel, mat) {
      const geo = new T.ExtrudeGeometry(path, {
        depth: front - back - 2 * bevel,
        bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel,
        bevelSegments: 5, curveSegments: 10
      });
      return part(blade, geo, mat, 0, 0, back + bevel);
    }

    function rounded(x, y, w, h, r) {
      const path = new T.Shape();
      path.moveTo(x + r, y);
      path.lineTo(x + w - r, y);
      path.quadraticCurveTo(x + w, y, x + w, y + r);
      path.lineTo(x + w, y + h - r);
      path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      path.lineTo(x + r, y + h);
      path.quadraticCurveTo(x, y + h, x, y + h - r);
      path.lineTo(x, y + r);
      path.quadraticCurveTo(x, y, x + r, y);
      return path;
    }

    // All score lines share one draw call. Shorten them near the curved toe.
    function grooves(z, start, step, count, width, ends) {
      const vertices = [];
      for (let i = 0; i < count; i++) {
        const y = start + i * step;
        const [a, b] = ends(y);
        vertices.push(a,y,z, b,y,z, b,y+width,z, a,y,z, b,y+width,z, a,y+width,z);
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
      geo.computeVertexNormals();
      part(blade, geo, mats.dark);
    }

    function weight(x, y, z, radius) {
      function disc(r, depth, mat, sides = 36) {
        const geo = new T.CylinderGeometry(r, r, 0.6, sides);
        part(blade, geo, mat, x, y, z - depth).rotation.x = -Math.PI / 2;
      }
      disc(radius, 0, mats.dark);
      disc(radius * 0.82, 0.18, mats.chrome);
      disc(radius * 0.63, 0.26, mats.accent);
      disc(radius * 0.33, 0.33, mats.dark, 6);
    }

    function makeIron() {
      const outline = new T.Shape();
      outline.moveTo(-49, 14);
      outline.bezierCurveTo(-49, 24, -43, 28, -34, 26);
      outline.bezierCurveTo(-14, 22, 16, 6, 32, 5);
      outline.quadraticCurveTo(39, 5, 39, -5);
      outline.bezierCurveTo(39, -21, 32, -24, 19, -25);
      outline.quadraticCurveTo(-15, -28, -36, -24);
      outline.bezierCurveTo(-48, -22, -51, -7, -49, 14);
      mill(outline, -6, 6, 1.9, mats.body);
      grooves(6.06, -21, 3.35, 13, 0.48, y => [-41, Math.min(22, 30 - 2.5 * y)]);

      const cavity = new T.Shape();
      cavity.moveTo(-44, 11);
      cavity.quadraticCurveTo(-44, 23, -34, 20);
      cavity.bezierCurveTo(-17, 16, 10, 4, 25, 1);
      cavity.bezierCurveTo(32, 0, 29, -13, 23, -16);
      cavity.quadraticCurveTo(-8, -21, -36, -17);
      cavity.quadraticCurveTo(-45, -15, -44, 11);

      const rim = outline.clone();
      rim.holes.push(cavity);
      mill(rim, -10.4, -3, 1.25, mats.body);
      mill(cavity, -7.6, -4.7, 0.6, mats.dark);

      // Brushed insert bordered by a fine ribbon that sweeps down to the heel.
      const insert = new T.Shape();
      insert.moveTo(-40, 11);
      insert.quadraticCurveTo(-40, 18, -34, 16);
      insert.quadraticCurveTo(-19, 12, 14, -0.5);
      insert.bezierCurveTo(-11, 1, -22, -7, -39, -7);
      insert.quadraticCurveTo(-41, 0, -40, 11);
      mill(insert, -9.3, -7.1, 0.64, mats.face);
      const flash = new T.Shape();
      flash.moveTo(-40, -10);
      flash.bezierCurveTo(-22, -10, -9, 1, 25, -3.5);
      flash.bezierCurveTo(-4, -3, -17, -13, -40, -11.8);
      flash.closePath();
      mill(flash, -9.2, -7, 0.25, mats.accent);

      const sole = new T.Shape();
      sole.moveTo(-44, -16);
      sole.bezierCurveTo(-14, -20, 5, -5, 29, -7);
      sole.quadraticCurveTo(33, -21, 17, -23);
      sole.quadraticCurveTo(-12, -26, -35, -22.5);
      sole.quadraticCurveTo(-42, -21, -44, -16);
      mill(sole, -15.5, -5.2, 1.6, mats.body);
      weight(20, -15, -15.5, 4.25);
    }

    function makeWedge() {
      const outline = new T.Shape();
      outline.moveTo(-49, 3);
      outline.bezierCurveTo(-49, 23, -38, 34, -20, 31);
      outline.bezierCurveTo(-1, 28, 8, 11, 31, 8);
      outline.quadraticCurveTo(39, 7, 36, -7);
      outline.bezierCurveTo(32, -25, 18, -27, -5, -28);
      outline.bezierCurveTo(-37, -29, -49, -21, -49, 3);
      mill(outline, -4, 5, 1.6, mats.body);
      grooves(5.06, -23, 2.87, 18, 0.46, y => [
        -43 + Math.max(0, Math.abs(y) - 13) * 0.87,
        Math.min(21, 29 - 1.85 * y, 45 + 1.35 * y)
      ]);

      const muscle = new T.Shape();
      muscle.moveTo(-46, 3);
      muscle.bezierCurveTo(-27, 13, 5, -10, 32, -1);
      muscle.bezierCurveTo(32, -21, 17, -25, -6, -26);
      muscle.bezierCurveTo(-37, -27, -46, -18, -46, 3);
      mill(muscle, -12.5, -2, 1.9, mats.body);
      const lip = new T.Shape();
      lip.moveTo(-41, 10);
      lip.bezierCurveTo(-30, 14, -17, 7, 11, 2);
      lip.bezierCurveTo(-17, 4, -30, 11, -41, 8);
      lip.closePath();
      mill(lip, -5.1, -3.7, 0.2, mats.accent);
      for (let i = 0; i < 3; i++) weight(-25 + i * 15, -13, -12.5, 4.9);
    }

    function makePutter() {
      mill(rounded(-55, -12, 110, 24, 5), -1, 11, 1.7, mats.body);
      mill(rounded(-39, -9, 78, 18, 2), 10.3, 11.6, 0.4, mats.dark);
      mill(rounded(-38, -8.3, 76, 16.6, 2), 11.1, 11.9, 0.27, mats.face);
      grooves(11.96, -6.7, 1.44, 10, 0.26, y => [-36, 36]);

      // A milled flange with heel and toe weights framing the central sight line.
      mill(rounded(-53, -12.1, 106, 4.5, 1.6), -21, 3, 1.4, mats.body);
      for (const side of [-1, 1]) {
        const x = side * 43;
        mill(rounded(x - 10.5, -11.6, 21, 22.2, 3), -22, 3, 1.65, mats.body);
        weight(x, -1, -22, 7.1);
      }
      mill(rounded(-32, 6, 64, 6, 1.5), -7.8, 3, 1.3, mats.body);
      mill(rounded(-29.8, -6, 59.6, 10, 1), -2, -0.5, 0.35, mats.dark);
      backTrim = mill(rounded(-24, -1.6, 48, 1.2, 0.6), -2.5, -1.5, 0.18, mats.accent);
      for (const [y, z, length] of [[13.74, 1, 14], [-6.08, -13, 14]]) {
        part(blade, new T.BoxGeometry(1.4, 0.16, length), mats.accent, 0, y, z);
      }
    }

    if (putter) makePutter();
    else if (wedge) makeWedge();
    else makeIron();

    const axis = T.MathUtils.degToRad(putter ? 19 : wedge ? 26 : 28);
    const direction = new T.Vector3(Math.sin(axis), Math.cos(axis), 0);
    const base = putter ? new T.Vector3(37, 5, 2)
      : wedge ? new T.Vector3(28, -9, 7) : new T.Vector3(29, -12, 4);
    const length = putter ? 37 : wedge ? 58 : 53;
    const socket = base.clone().addScaledVector(direction, length);
    function turn(profile, mat) {
      const geo = new T.LatheGeometry(profile.map(([r,h]) => new T.Vector2(r,h)), 48);
      const partMesh = part(group, geo, mat);
      partMesh.position.copy(base);
      partMesh.rotation.z = -axis;
    }
    const r = putter ? 6.15 : 6.95;
    turn([[0,0],[r+2,0],[r+2,4],[r+1,10],[r,16],
      [r,length-3],[r-0.3,length-2.5],[0,length-2.5]], mats.body);
    turn([[r-0.2,length-4.2],[r+0.05,length-4.2],[r+0.05,length-3.2],
      [r-0.2,length-3.2]], mats.accent);
    turn([[0,length-2.6],[r-0.22,length-2.6],[r-0.5,length-0.25],
      [r-0.7,length],[0,length]], mats.chrome);
    return {group, socket, direction, backTrim};
  };
})();

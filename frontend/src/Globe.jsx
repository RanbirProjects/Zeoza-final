import { useEffect, useRef } from 'react'
import * as THREE from 'three'
export default function Globe() {
  const r = useRef()
  useEffect(() => {
    const el = r.current, w = el.clientWidth, h = el.clientHeight
    const rd = new THREE.WebGLRenderer({ alpha: true, antialias: true }); rd.setPixelRatio(Math.min(devicePixelRatio, 1.5)); rd.setSize(w, h); el.appendChild(rd.domElement)
    const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(45, w / h, .1, 100); cam.position.z = 4.2
    const g = new THREE.Group(); sc.add(g); const geo = new THREE.IcosahedronGeometry(1.5, 2)
    g.add(new THREE.LineSegments(new THREE.WireframeGeometry(geo), new THREE.LineBasicMaterial({ color: 0x19e6d4, transparent: true, opacity: .35 })))
    g.add(new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xffffff, size: .035 })))
    let id, vis = true; const io = new IntersectionObserver(([e]) => vis = e.isIntersecting); io.observe(el)
    const loop = () => { id = requestAnimationFrame(loop); if (vis) { g.rotation.y += .003; g.rotation.x += .001; rd.render(sc, cam) } }; loop()
    return () => { cancelAnimationFrame(id); io.disconnect(); rd.dispose(); el.removeChild(rd.domElement) }
  }, [])
  return <div ref={r} className="globe" aria-hidden="true" />
}

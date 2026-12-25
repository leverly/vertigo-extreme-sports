import * as T from 'three'
import {clamp} from './physics.js'

// Two-link solver in chassis coordinates. The pole keeps elbows wide and
// knees ahead of the pegs as the rider stands or absorbs a landing.
const downward=new T.Vector3(0,-1,0)
export function reach(upper,lower,origin,goal,pole,l1,l2,parent){
 const ray=goal.sub(origin),dist=clamp(ray.length(),.001,l1+l2-.001)
 ray.normalize()
 const along=(dist*dist+l1*l1-l2*l2)/(2*dist)
 pole.addScaledVector(ray,-pole.dot(ray)).normalize()
 const first=ray.clone().multiplyScalar(along).addScaledVector(pole,Math.sqrt(Math.max(0,l1*l1-along*along)))
 const second=ray.multiplyScalar(dist).sub(first)
 const q=new T.Quaternion().setFromUnitVectors(downward,first.normalize())
 upper.quaternion.copy(q)
 if(parent)upper.quaternion.premultiply(parent.clone().invert())
 lower.quaternion.setFromUnitVectors(downward,second.normalize()).premultiply(q.invert())
}

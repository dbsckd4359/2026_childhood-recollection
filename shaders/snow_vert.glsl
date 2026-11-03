#version 300 es

layout(location = 0) in vec3 initStartPos;
layout(location = 1) in float speed;

uniform mat4 viewMat, projMat;

uniform float time;
uniform float FallHeight;

void main(){
 float y = initStartPos.y - time * speed; 
    y = mod(y, FallHeight) - FallHeight * 0.5;

    vec3 pos = vec3(initStartPos.x, y, initStartPos.z);
    gl_Position =  projMat* viewMat*  vec4(pos, 1.0); //독립적인 눈덩이

    gl_PointSize = 6.0;
}
import {create} from 'zustand';

export const useTest = create((set) => ({
    //state
    x:10,
    y:20,
    user:{
        name:"abhi",
        age:21,
    },

    //functions to modify state
    incrementX:()=> set((state)=>({x:state.x+1})),
    decrementX:()=> set((state)=>({x:state.x-1})),
    incrementY:()=> set((state)=>({y:state.y+1})),
    incrementXByValue:(v)=> set((state)=>({x:state.x+v})),
    updateUser:()=>set((state)=>({user:{...state.user, age:state.user.age+1}})),
}))
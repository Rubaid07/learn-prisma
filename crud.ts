import { prisma } from "./lib/prisma";

async function run() {
    // ************ create user ************
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: "Jubaid Islam",
    //         email: "jubaid@gmail.com"
    //     }
    // })
    // console.log("Created user: ", createUser);


    // ************ create post ************
    // const createPost = await prisma.post.create({
    //     data: {
    //         title: "This is title",
    //         content: "This is a content",
    //         authorId: 1
    //     }
    // })
    // console.log("created post: ", createPost);


    // ************ create profile ************
    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: "Hey i am rubaid",
    //         userId: 1
    //     }
    // })
    // console.log("createdProfile: ", createdProfile);

    // ************ retrive all user ************
    // const users = await prisma.user.findMany({
    //     // include:{
    //     //     posts: true,
    //     //     profile: true
    //     // },
    //     select: {
    //         posts: true,
    //         profile: true
    //     }
    // });
    // console.dir(users, {depth: Infinity});

    // ************ update user data ************
    // const updateUser = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: "update bio",
    //         dateOfBirth: "2025-12-28T14:56:21.446Z"
    //     }
    // })
    // console.log("updated prodile: ", updateUser);

    // ************ delete user ************
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log(deleteUser);

    // ************ get user by id ************
    // const getUserById = await prisma.user.findUnique({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log(getUserById);
}
run()
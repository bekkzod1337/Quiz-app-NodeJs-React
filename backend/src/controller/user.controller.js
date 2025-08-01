    // userController.js
    import { Router } from 'express';
    import { createUser, getAllUsers, getUserById, updateUser, deleteUser, loginUser, registerUser } from '../core/user/user.service.js';

    const userRouter = Router();

    userRouter.post('/login', loginUser);
    userRouter.post('/register', registerUser);
    userRouter.post('/', createUser);
    userRouter.get('/', getAllUsers);
    userRouter.get('/:id', getUserById);
    userRouter.delete('/:id', deleteUser);
    userRouter.put('/:id', updateUser);

    export default userRouter;
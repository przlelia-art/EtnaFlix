import React, { createContext, useState, ReactNode } from 'react';

type User = {
    email: string;
    password: string;
};

type UserContextType = {
    users: User[];
    addUser: (user: User) => void;
};

export const UserContext = createContext<UserContextType>({
    users: [],
    addUser: () => {},
});

export const UserProvider = ({ children }: { children: ReactNode }) => {
    const [users, setUsers] = useState<User[]>([
        { email: 'test@test.com', password: '123456' },
        { email: 'john@example.com', password: 'abcdef' },
    ]);

    const addUser = (user: User) => {
        setUsers(prev => [...prev, user]);
    };

    return (
        <UserContext.Provider value={{ users, addUser }}>
            {children}
        </UserContext.Provider>
    );
};

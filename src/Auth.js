import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

function fakeLoginApi({ username, password }) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (username === 'student' && password === 'password') {
                // "generate" fake JWT token
                const fakeToken = 'fake.jwt.token.12345';
                resolve({
                    user: { username: 'student' },
                    token: fakeToken,
                });
            } else {
                reject(new Error('Invalid username or password'));
            }
        }, 800);
    });
}
export const loginAsync = createAsyncThunk(
    'auth/loginAsync',
    async ({ username, password }, { rejectWithValue }) => {
        try {
            const response = await fakeLoginApi({ username, password });
            return response; // { user, token }
        } catch (err) {
            return rejectWithValue(err.message);
        }
    }
);

const initialState = {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
};
const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout(state) {
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginAsync.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(loginAsync.fulfilled, (state, action) => {
                state.loading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
            })
            .addCase(loginAsync.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || 'Login failed';
            });
    },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
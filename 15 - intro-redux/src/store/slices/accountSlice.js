import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

const initialState = { balance: 0, loan: 0, loanPurpose: '', isLoading: false };

const accountSlice = createSlice({
    name: 'account',
    initialState,
    reducers: {
        withdraw(state, action) {
            state.balance -= action.payload;
        },
        requestLoan: {
            prepare(loan, loanPurpose) {
                return {
                    payload: { loan, loanPurpose },
                };
            },
            reducer(state, action) {
                if (state.loan > 0) return;

                state.balance = state.balance + action.payload.loan;
                state.loan = action.payload.loan;
                state.loanPurpose = action.payload.loanPurpose;
            },
        },
        payLoan(state) {
            state.balance -= state.loan;
            state.loan = 0;
            state.loanPurpose = '';
        },
        convertingCurrency(state) {
            state.isLoading = true;
        },
    },
    extraReducers(builder) {
        builder
            .addCase(deposit.pending, state => {
                state.isLoading = true;
            })
            .addCase(deposit.fulfilled, (state, action) => {
                state.balance += action.payload;
                state.isLoading = false;
            })
            .addCase(deposit.rejected, state => {
                state.isLoading = false;
            });
    },
});

export const deposit = createAsyncThunk(
    'account/deposit',
    async function ({ depositAmount: amount, currency }) {
        if (currency === 'USD') return amount;

        const res = await fetch(
            `https://api.frankfurter.dev/v1/latest?amount=${amount}&base=${currency}&symbols=USD`
        );
        const data = await res.json();

        return data.rates.USD;
    }
);

export const { withdraw, requestLoan, payLoan, convertingCurrency } = accountSlice.actions;

export default accountSlice.reducer;

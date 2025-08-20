import {deposit, withdraw} from "../features/accaunt/balanceSlice.ts";
import {useState} from "react";
import {fetchQuote} from '../features/api/quoteAction.ts';
import {useAppDispatch} from "../configureStore/hooks.ts";

const Operation = () => {
    const [sum, setSum] = useState(0);

    const dispatch = useAppDispatch();

    return (

        <>


            <div className={'flex justify-center '}>
                <button
                    className='bg-blue-500 hover:bg-blue-700 text-white font-bold text-lg rounded-lg py-2 px-3'
                    onClick={() => dispatch(withdraw(sum))}>Withdraw
                </button>


                <input
                    className={'text-center text-white  border border text-lg font-bold rounded-lg py-2 px-3'}
                    type='number'
                    onChange={e => setSum(+e.target.value)}

                    value={sum}/>


                <button
                    className='bg-blue-500 hover:bg-blue-700 text-white font-bold text-lg rounded-lg py-2 px-3'

                    onClick={() => dispatch(deposit(sum))}>Deposit
                </button>

            </div>

            <div className={'flex justify-center '}>
                <button
                    onClick={() => dispatch((fetchQuote()))}
                    className={'bg-blue-300 hover:bg-blue-400 text-white font-bold text-lg rounded-lg py-2 px-9 mt-1'}>
                    Get Quote
                </button>
            </div>
        </>
    );
};

export default Operation;

//Пользователь вводит сумму
//При клике вызывается dispatch, и передаётся действие (withdraw или deposit).
// store обрабатывает его через редьюсер, обновляет состояние.
// Balance автоматически обновляется.
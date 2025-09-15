'use client';

import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'

export default function Delete(){
    const [expression, setExpression] = useState('');
    const [chosenLetter, setChosenLetter] = useState('');
    const [result, setResult] = useState('');

    const countLetters = () => {
        const count = expression.split('').filter((letter) => letter === chosenLetter);
        setResult(count.length);
    };

    return (
        <div>
            <Head>
                <title>Delete chosen letters</title>
            </Head>
        <input type="text"
        className='styled-input'
        value={expression}
        onChange={(e) => setExpression(e.target.value)}
        placeholder='Введите строку'
        />
        <button className="green-button" onClick={countLetters}
        >Count</button>
        <div>
            <input type='text'
            className='styled-input'
            value={chosenLetter}
            onChange={(l) => setChosenLetter(l.target.value)}
            placeholder='Введите букву'
        />
        </div>
        <div>
            <strong
            style = {{

            }}
            >Result: </strong> {result}
        </div>
        <Link href='/'>Back to root</Link>
        </div>
    )}
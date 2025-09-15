'use client';

import Link from 'next/link'
import Head from 'next/head'
import { useState } from 'react';

export default function Calculate(){
    const [expression, setExpression] = useState('');     
    const [result, setResult] = useState('');
    const operators = ['+', '-', '*', '/'];

    const handelCalculate = () =>{
        const clearExpr = expression.replace(/\s+/g, '');

        const operatorFound = operators.find(op => clearExpr.includes(op))

        const [left, right] = clearExpr.split(operatorFound)
        const num1 = parseFloat(left)
        const num2 = parseFloat(right)

        let res
        switch (operatorFound){
            case '+':
                res = num1+num2;
                break;
            case '-':
                res = num1-num2;
                break;
            case '*':
                res= num1*num2
                break;
            case '/':
                res = num2 !== 0 ? num1/num2 : "Деление на 0"; 
                break;
        }
        setResult(res)
    };
    return (
        <div>
        <Head>
          <title>Calculator</title>
        </Head>
        <input
          type='text'
          className='styled-input'
          value={expression}
          onChange={(e)=> setExpression(e.target.value)}/>
        <button className='green-button' onClick={handelCalculate}>Solve</button>
        <div>
            <strong>Результат:</strong> {result}
        </div>
        <div>
        <Link href="/">Back to root</Link>
        </div>
    </div>
    );
}
'use client'
import React, { Component } from "react";
import './Calculadora.css'
import Button from '../components/button.jsx';
import Display from '../components/Dipslay.jsx';

const initialState = {
    displayValue: '0',
    clearDisplay: false,
    operation: null,
    values: [0, 0],
    current: 0
}

export default class Calculadora extends Component {
    state = { ...initialState }

    constructor(props) {
        super(props)
        this.clearMemory = this.clearMemory.bind(this)
        this.SetOperation = this.SetOperation.bind(this)
        this.AddDigit = this.AddDigit.bind(this)
    }

    clearMemory() {
        this.setState({ ...initialState })
    }

    SetOperation(operation) {
        if (this.state.current === 0) {
            this.setState({ operation, current: 1, clearDisplay: true })
        } else {
            const equals = operation === '='
            const currentOperation = this.state.operation
            const values = [...this.state.values]

            try {
                values[0] = eval(`${values[0]} ${currentOperation} ${values[1]}`)
                if (isNaN(values[0]) || !isFinite(values[0])) {
                    this.clearMemory()
                    return
                }
            } catch (e) {
                values[0] = this.state.values[0]
            }

            const resultString = String(values[0]);
            if (resultString.length > 10) {
                this.setState({
                    displayValue: 'ERRO',
                    operation: null,
                    current: 0,
                    clearDisplay: true,
                    values: [0, 0]
                });
                return;
            }

            values[1] = 0
            
            this.setState({
                displayValue: resultString,
                operation: equals ? null : operation,
                current: equals ? 0 : 1,
                clearDisplay: !equals,
                values
            })
        }
    }

    AddDigit(n) {
        if (this.state.displayValue.length >= 10 && !this.state.clearDisplay) {
            return
        }

        if (n === '.' && this.state.displayValue.includes('.')) {
            return
        }
        
        const clearDisplay = this.state.displayValue === '0' || this.state.clearDisplay
        const currentValue = clearDisplay ? '' : this.state.displayValue
        const displayValue = currentValue + n
        this.setState({ displayValue, clearDisplay: false })

        if (n !== '=') {
            const newValue = parseFloat(displayValue)
            const values = [...this.state.values]
            values[this.state.current] = newValue
            this.setState({ values })
        }
    }

    render() {
        return (
            <div className="Calculadora">
                <Display value={this.state.displayValue} />
                <Button label="AC" click={this.clearMemory} triple />
                <Button label="/" click={this.SetOperation} operation />
                <Button label="7" click={this.AddDigit} />
                <Button label="8" click={this.AddDigit} />
                <Button label="9" click={this.AddDigit} />
                <Button label="*" click={this.SetOperation} operation />
                <Button label="4" click={this.AddDigit} />
                <Button label="5" click={this.AddDigit} />
                <Button label="6" click={this.AddDigit} />
                <Button label="-" click={this.SetOperation} operation />
                <Button label="1" click={this.AddDigit} />
                <Button label="2" click={this.AddDigit} />
                <Button label="3" click={this.AddDigit} />
                <Button label="+" click={this.SetOperation} operation />
                <Button label="0" click={this.AddDigit} double />
                <Button label="." click={this.AddDigit} />
                <Button label="=" click={this.SetOperation} operation />
            </div>
        )
    }
}
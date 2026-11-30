import { useState } from 'react';

export default function Calculator() {
	const [displayValue, setDisplayValue] = useState('');
	const toggleSign = () => {
		setDisplayValue((currentValue) => {
			const numberMatch = currentValue.match(/(\d+(?:\.\d*)?|\.\d+)$/);
			if (!numberMatch) return currentValue;

			const numberStart = numberMatch.index;
			const signIndex = numberStart - 1;
			const hasNegativeSign =
				currentValue[signIndex] === '−' &&
				(signIndex === 0 || /[+×÷−]/.test(currentValue[signIndex - 1]));
			const prefixEnd = hasNegativeSign ? signIndex : numberStart;

			return `${currentValue.slice(0, prefixEnd)}${hasNegativeSign ? '' : '−'}${currentValue.slice(numberStart)}`;
		});
	};

	return (
		<main className="flex min-h-screen items-center justify-center bg-[#b9a7dc] p-4">
			<section
				className="w-90 max-w-full rounded-4xl border border-white/60 bg-[#f7f5fb] p-5 shadow-[0_24px_60px_rgba(62,43,91,0.28)]"
				aria-label="Calculator"
			>
				<div className="mb-5 flex h-28 items-end justify-end rounded-[20px] bg-[#312d3a] px-6 pb-5 shadow-inner">
					<input
						type="text"
						value={displayValue}
						readOnly
						aria-label="Calculator display"
						className="block w-full min-w-0 border-0 bg-transparent p-0 text-right font-light leading-none tracking-tight text-white outline-none"
						style={{
							fontSize: `${Math.max(12, Math.min(48, 260 / Math.max(displayValue.length, 1) / 0.62))}px`,
						}}
					/>
				</div>

				<div className="grid grid-cols-4 gap-3">
					<input
						type="button"
						value="AC"
						className="calculator-key bg-[#dfdae8] text-[#514a5e]"
						onClick={() => setDisplayValue('')}
					/>
					<input
						type="button"
						value="DE"
						className="calculator-key bg-[#dfdae8] text-[#514a5e]"
						onClick={() => setDisplayValue(displayValue.slice(0, -1))}
					/>
					<input
						type="button"
						value="%"
						className="calculator-key bg-[#dfdae8] text-[#514a5e]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="÷"
						className="calculator-key bg-[#a88bd2] text-white"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>

					<input
						type="button"
						value="7"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="8"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="9"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="×"
						className="calculator-key bg-[#a88bd2] text-white"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>

					<input
						type="button"
						value="4"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="5"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="6"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="−"
						className="calculator-key bg-[#a88bd2] text-white"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>

					<input
						type="button"
						value="1"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="2"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="3"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="+"
						className="calculator-key bg-[#a88bd2] text-white"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>

					<input
						type="button"
						value="±"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={toggleSign}
					/>
					<input
						type="button"
						value="0"
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="."
						className="calculator-key bg-white text-[#3d3946]"
						onClick={(e) => setDisplayValue(displayValue + e.target.value)}
					/>
					<input
						type="button"
						value="="
						className="calculator-key bg-[#7c5ba3] text-white"
						onClick={() => {
							const expression = displayValue
								.replaceAll('−−', '− −')
								.replaceAll('×', '*')
								.replaceAll('÷', '/')
								.replaceAll('−', '-');
							const result = eval(expression);
							setDisplayValue(Number.isFinite(result) ? String(result) : 'Error');
						}}
					/>
				</div>
			</section>
		</main>
	);
}

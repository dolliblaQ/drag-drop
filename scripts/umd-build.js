import build from './build.js';


export default ([
	{
		input: 'entry/entry-complete.js',
		output: Object.assign({}, build.output, {
			file: './Sortable.js',
			format: 'umd'
		})
	}
]).map(config => {
	let buildCopy = { ...build };
	return Object.assign(buildCopy, config);
});

# updated 2025-03-18T09:59:09

# updated 2022-10-22T21:59:00

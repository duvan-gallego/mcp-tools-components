# MCP Tools Components

## React + TypeScript + Vite + Storybook

This repository provides a standalone approach for developing React UI components. Each component can be built independently and deployed for direct use in any MCP server environment.

Included are four Vite-coded example components. The build process uses the `build-all` script, as proposed in the OpenAI openai-apps-sdk-examples repository.


## Usage

To build and export all components as independent, standalone assets, run:

```bash
pnpm build
```

To start Storybook and work on the components, run:

```bash
pnpm storybook
```

To preview the components, you can serve them with any static file server. Alternatively, use the following command and navigate to the desired component, e.g., `http://localhost:3000/calculator.html`:

```bash
pnpm preview
```

## React Compiler

The React Compiler is enabled in this template. For more information, see the [React Compiler documentation](https://react.dev/learn/react-compiler).

**Note:** Enabling the React Compiler may impact Vite development and build performance.

## License

MIT License


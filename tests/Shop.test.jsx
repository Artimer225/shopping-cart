import { describe, it, expect } from 'vitest';
import {cleanup, render, screen} from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import Shop from '../src/components/Shop.jsx'
import {createMemoryRouter, RouterProvider} from "react-router";
import Layout from "../src/components/Layout.jsx";

afterEach(() => {
    cleanup();
    vi.resetModules();
});

describe('Shop component has a card which', () => {
    it ('renders name of a good', () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        expect(screen.getByText('Occultist')).toBeInTheDocument()
    })
    it('renders an image of a good', () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        expect(screen.getByAltText('Occultist image')).toBeInTheDocument()
    })
    it('renders an add to cart button', () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        expect(screen.getAllByRole('button', {name: 'Add to cart'})[0]).toBeInTheDocument()
    })
})

describe('Card element button', () => {
    // beforeEach(() => {
    //     const routes = [
    //         {
    //             path: '/',
    //             element: <Layout />,
    //             children: [{ path: 'shop', element: <Shop /> }]
    //         }
    //     ];
    //
    //     const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });
    //
    //     render(<RouterProvider router={router} />);
    // })
    it('on click changes number of goods to one', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const button = screen.getAllByRole('button', { name: 'Add to cart' });
        await user.click(button[0]);

        expect(screen.getByText(/SHOPPING CART \| 1/i)).toBeInTheDocument();
    })

    it('after first click changes initial text to "In the cart" one', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();

        const button = screen.getAllByRole('button', { name: 'Add to cart' });
        await user.click(button[0]);
        expect(await screen.findByRole('button', {name: 'In the cart'})).toBeInTheDocument();
    })

    it('renders increment and decrement buttons after first click', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();

        const button = screen.getAllByRole('button', { name: 'Add to cart' });
        await user.click(button[0]);

        expect(await screen.findByRole('button', {name: '-'})).toBeInTheDocument()
        expect(await screen.findByDisplayValue('1')).toBeInTheDocument()
        expect(await screen.findByRole('button', {name: '+'})).toBeInTheDocument()
    })

    it('second click on "In the cart" does not change the number of goods', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const button = screen.getAllByRole('button', { name: 'Add to cart' });
        await user.dblClick(button[0]);
        expect(screen.getByText(/SHOPPING CART \| 1/i)).toBeInTheDocument();
    })
})

describe('Card decrement, input and increment', () => {
    it('decrement on 1 changes button to init state', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const button = screen.getAllByRole('button', { name: 'Add to cart' });
        await user.click(button[0]);
        const decrement = await screen.findByRole('button', {name: '-'})
        await user.click(decrement)
        expect(screen.queryByRole('button', {name: 'In the cart'})).not.toBeInTheDocument();
    })

    it('increment adds 1 to the init value', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const button = screen.getAllByRole('button', {name: 'Add to cart'});
        await user.click(button[0]);
        const increment = await screen.findByRole('button', {name: '+'});
        await user.click(increment)
        expect(await screen.findByDisplayValue('2')).toBeInTheDocument()
    })

    it('decrement on 2 successfully subtracts one', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const button = screen.getAllByRole('button', {name: 'Add to cart'});
        await user.click(button[0]);
        const increment = await screen.findByRole('button', {name: '+'});
        await user.click(increment)
        expect(await screen.findByDisplayValue('2')).toBeInTheDocument()
        const decrement = screen.getByRole('button', {name: '-'})
        await user.click(decrement);
        expect(await screen.findByDisplayValue('1')).toBeInTheDocument()
    })
})

describe('Multiple card elements', () => {
    it('Total amount is 6', async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
        const user = userEvent.setup();
        const addBtns = screen.getAllByRole('button', { name: /add to cart/i });
        await user.click(addBtns[1]);
        await user.click(addBtns[2]);
        await user.click(addBtns[5]);
        await screen.findByText(/SHOPPING CART \| 3/i);

        for (let i = 0; i < 3; i++) {
            const plusButtons = await screen.findAllByRole('button', { name: '+' });
            await user.click(plusButtons[i])
        }
        screen.debug()
        expect(await screen.findByText(/SHOPPING CART \| 6/i));
    })
})
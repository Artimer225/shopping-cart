import { describe, it, expect } from 'vitest';
import { render, screen } from "@testing-library/react";
import userEvent from '@testing-library/user-event';
import Shop from '../src/components/Shop.jsx'
import {createMemoryRouter, createRoutesStub, MemoryRouter, Outlet, Route, RouterProvider, Routes} from "react-router";
import {useState} from "react";
import Layout from "../src/components/Layout.jsx";

describe('Shop component has a card which', () => {
    const routes = [
        {
            path: '/',
            element: <Layout />,
            children: [{ path: 'shop', element: <Shop /> }]
        }
    ];

    const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });


    it ('renders name of a good', () => {
        render(<RouterProvider router={router} />);
        expect(screen.getByText('Flakker')).toBeInTheDocument()
    })
    it('renders an image of a good', () => {
        render(<RouterProvider router={router} />);
        expect(screen.getByAltText('Flakker image')).toBeInTheDocument()
    })
    it('renders an add to cart button', () => {
        render(<RouterProvider router={router} />);
        expect(screen.getByRole('button', {name: 'Add to cart'})).toBeInTheDocument()
    })
})

describe('Card element button', () => {
    beforeEach(() => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
    })
    it('on click changes number of goods to one', async () => {
        const user = userEvent.setup();
        const button = screen.getByRole('button', { name: 'Add to cart' });
        await user.click(button);

        expect(screen.getByText(/SHOPPING CART \| 1/i)).toBeInTheDocument();
    })

    it('after first click changes initial text to "In the cart" one', async () => {
        const user = userEvent.setup();

        const button = screen.getByRole('button', { name: 'Add to cart' });
        await user.click(button);
        expect(screen.queryByRole('button', {name: 'Add to cart'})).not.toBeInTheDocument();
        expect(await screen.findByRole('button', {name: 'In the cart'})).toBeInTheDocument();
    })

    it('renders increment and decrement buttons after first click', async () => {
        const user = userEvent.setup();

        const button = screen.getByRole('button', { name: 'Add to cart' });
        await user.click(button);

        expect(await screen.findByRole('button', {name: '-'})).toBeInTheDocument()
        expect(await screen.findByDisplayValue('1')).toBeInTheDocument()
        expect(await screen.findByRole('button', {name: '+'})).toBeInTheDocument()
    })

    it('second click on "In the cart" does not change the number of goods', async () => {
        const user = userEvent.setup();
        const button = screen.getByRole('button', { name: 'Add to cart' });
        await user.dblClick(button);
        expect(screen.getByText(/SHOPPING CART \| 1/i)).toBeInTheDocument();
    })
})

describe('Card increment, decrement and input', async () => {
    beforeEach(async () => {
        const routes = [
            {
                path: '/',
                element: <Layout />,
                children: [{ path: 'shop', element: <Shop /> }]
            }
        ];

        const router = createMemoryRouter(routes, { initialEntries: ['/shop'] });

        render(<RouterProvider router={router} />);
    })
    it('decrement on 1 changes button to init state', async () => {
        const user = userEvent.setup();
        const button = screen.getByRole('button', { name: 'Add to cart' });
        await user.click(button);
        const decrement = await screen.findByRole('button', {name: '-'})
        await user.click(decrement)
        expect(screen.queryByRole('button', {name: 'In the cart'})).not.toBeInTheDocument();
        expect(screen.queryByRole('button', {name: 'Add to cart'})).toBeInTheDocument();
    })

    it('increment adds 1 to the init value', async () => {
        const user = userEvent.setup();
        const button = screen.getByRole('button', {name: 'Add to cart'});
        await user.click(button);
        const increment = screen.findByRole('button', {name: '+'});
        expect(await screen.findByDisplayValue('2')).toBeInTheDocument()
    })

    // it('decrement on 2 successfully subtracts one', async () => {
    //
    // })
})
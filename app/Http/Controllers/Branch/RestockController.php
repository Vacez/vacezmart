<?php

namespace App\Http\Controllers\Branch;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\RestockRequest;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RestockController extends Controller
{
    public function index()
    {
        $branchId = auth()->user()->branch_id;

        return Inertia::render('Branch/Restock/Index', [
            'products' => Product::all(),
            'myRequests' => RestockRequest::with('product')
                ->where('branch_id', $branchId)
                ->orderBy('created_at', 'desc')
                ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|numeric|min:1',
        ]);

        RestockRequest::create([
            'branch_id' => auth()->user()->branch_id,
            'product_id' => $request->product_id,
            'quantity' => $request->quantity,
            'status' => 'pending',
        ]);

        return redirect()->back()->with('message', 'Restock request submitted.');
    }
}

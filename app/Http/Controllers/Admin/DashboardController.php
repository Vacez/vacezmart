<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Product;
use App\Models\RestockRequest;
use App\Models\Branch;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Dashboard', [
            'totalProducts' => Product::count(),
            'totalBranches' => Branch::count(),
            'pendingRequests' => RestockRequest::where('status', 'pending')->count(),
            'latestProducts' => Product::with('warehouseStock')->latest()->take(5)->get(),
            'branchStockOverview' => Branch::withCount(['stocks' => function($query) {
                $query->where('stock', '>', 0);
            }])->get(),
        ]);
    }
}

<?php

namespace App\Http\Controllers\Branch;

use App\Http\Controllers\Controller;
use App\Models\BranchStock;
use App\Models\RestockRequest;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $branchId = auth()->user()->branch_id;
        
        return Inertia::render('Branch/Dashboard', [
            'stocks' => BranchStock::with('product')->where('branch_id', $branchId)->get(),
            'pendingRequests' => RestockRequest::where('branch_id', $branchId)->where('status', 'pending')->count(),
        ]);
    }
}

<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class WebsiteController extends Controller
{
    public function index()
    {
        return view('Website.index');
    }
    public function project()
    {
        return view('Website.project');
    }
    public function project_list()
    {
        return view('Website.project_list');
    }
     public function journal()
    {
        return view('Website.journal');
    }
    public function journals_list()
    {
        return view('Website.journals_list');
    }
}

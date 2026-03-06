<?php

namespace App\Http\Controllers\Tenant;

use App\Http\Controllers\Controller;
use App\Services\ScheduleService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ScheduleController extends Controller
{
    //
    public function __construct(
        protected ScheduleService $scheduleService
    ){}

    public function index(Request $request)
    {
        $schedules = $this->scheduleService->getTenantSchedules($request->user()->id);
        return Inertia::render('Tenant/Schedules', [
            'schedules' => $schedules,
        ]);
    }

    public function store(Request $request)
    {
        $validate = $request->validate([
            'classroom_id' => 'required|exists:classrooms,id',
            'subject_id' => 'required|exists:subjects,id',
            'day_of_week' => 'required|integer|between:1,7', // 1: Senin, 7: Minggu
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'room' => 'nullable|string|max:255',
        ]);

        $this->scheduleService->createSchedule($validate);
        return redirect()->back()->with('success', 'Jadwal pelajaran berhasil ditambahkan!');
    }

    public function update(Request $request, string $id)
    {
        $validate = $request->validate([
            'subject_id' => 'required|exists:subjects,id',
            'day_of_week' => 'required|integer|between:1,7',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
            'room' => 'nullable|string|max:255',
        ]);

        $this->scheduleService->updateSchedule($id, $validate);

        return redirect()->back()->with('success', 'Jadwal pelajaran berhasil diperbarui!');
    }

    public function destroy(string $id)
    {
        $this->scheduleService->deleteSchedule($id);

        return redirect()->back()->with('success', 'Jadwal pelajaran berhasil dihapus!');
    }
}

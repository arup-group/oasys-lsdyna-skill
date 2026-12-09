// T/HIS script: find and mark the peak value in a selected force-time curve.

var curve = Curve.Pick("Select force-time curve");
if (!curve) {
    ErrorMessage("No curve selected.");
} else {
    // Refresh cached curve properties before reading extrema values.
    curve.Update();

    var peakForce = curve.ymax;
    var peakTime = curve.x_at_ymax;

    var graph = null;
    if (Graph.Total() > 0) {
        graph = Graph.GetFromID(1);
    }
    if (!graph) {
        graph = new Graph();
    }

    curve.AddToGraph(graph.id);

    // Replace any existing marker with the same acronym.
    var markerAcronym = "peak_force_marker";
    if (Datum.Exists(markerAcronym)) {
        Datum.Delete(markerAcronym);
    }

    // Point datum expects X,Y pairs in a flat array.
    var points = [peakTime, peakForce];
    var marker = new Datum(markerAcronym, Datum.POINTS, points);
    marker.label = "Peak";
    marker.label_position = Datum.LABEL_ABOVE_RIGHT;
    marker.AddToGraph(graph.id);

    Plot();

    var msg = "Peak force = " + peakForce + " at time = " + peakTime;
    Message(msg);
    Println(msg);
}
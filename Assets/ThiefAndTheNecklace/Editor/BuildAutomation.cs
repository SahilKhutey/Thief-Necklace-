#if UNITY_EDITOR
using System;
using System.IO;
using System.Linq;
using ThiefAndTheNecklace.Editor;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEngine;

namespace ThiefAndTheNecklace.EditorTools
{
    /// <summary>Builds the local offline prototype as a Windows development player.</summary>
    public static class BuildAutomation
    {
        private const string OutputPath = "Builds/WindowsDevelopment/ThiefAndTheNecklace.exe";

        [MenuItem("Thief & the Necklace/Build/Windows Development Player")]
        public static void BuildWindowsDevelopment()
        {
            PB1ProjectSetup.PrepareForBuild();
            var scenes=EditorBuildSettings.scenes.Where(scene => scene.enabled && !string.IsNullOrWhiteSpace(scene.path))
                .Select(scene => scene.path).ToArray();
            if (scenes.Length == 0) throw new InvalidOperationException("No enabled scenes are configured. Bootstrap preparation did not produce a build scene.");

            var absoluteOutput=Path.GetFullPath(OutputPath);
            Directory.CreateDirectory(Path.GetDirectoryName(absoluteOutput));
            var report=BuildPipeline.BuildPlayer(new BuildPlayerOptions
            {
                scenes=scenes,
                locationPathName=absoluteOutput,
                target=BuildTarget.StandaloneWindows64,
                options=BuildOptions.Development | BuildOptions.AllowDebugging
            });
            if (report.summary.result != BuildResult.Succeeded)
                throw new InvalidOperationException("Windows development build failed: " + report.summary.result + ". See the Unity build log for diagnostics.");
            Debug.Log("Windows development build succeeded: " + absoluteOutput + " (" + report.summary.totalSize + " bytes).");
        }
    }
}
#endif

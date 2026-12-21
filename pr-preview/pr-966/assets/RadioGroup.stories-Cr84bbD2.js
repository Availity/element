import{j as o}from"./iframe-SJQ6Y9Dh.js";import{C as p}from"./RadioGroup-D9TkqMbZ.js";import{B as m}from"./index-BGTSn0nv.js";import{P as l}from"./index-CIiV7ups.js";import{T as n}from"./index-D7XTPNLn.js";import{c as e,d as i}from"./index-BK0sDuFW.js";import{G as d}from"./index-rKZfAc4l.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-BWM2lk71.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-DxIytvxs.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-DT4WKKua.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-DYehtzUv.js";import"./styled-B0GV7rzD.js";import"./IconButton-XDYe2lcj.js";import"./memoTheme-CoBKQtLZ.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-CQDtJEfj.js";import"./useTimeout-CZ4mTec5.js";import"./TransitionGroupContext-C9oUDMrP.js";import"./useForkRef-Ddmm4oue.js";import"./useEventCallback-B3NVY_QE.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D_I6sBxJ.js";import"./Tooltip-aVg46L90.js";import"./useTheme-B4s9SW2M.js";import"./useSlot-BlnQAdvn.js";import"./mergeSlotProps-Cr_Nm17I.js";import"./useControlled-Dkd2B2B9.js";import"./getReactElementRef-BailgHSH.js";import"./Portal-B2qG-P6_.js";import"./utils-g4Wolpao.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-BkJxzfK_.js";import"./Button-BoJOtpds.js";import"./Paper-HZfeyB_d.js";import"./Typography-BxRv51-4.js";import"./index-MVgG_W0q.js";import"./index-B2OizG19.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-9_xZ9h0C.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-LJrknFwU.js";import"./formControlState-Dq1zat_P.js";import"./Select-DlCjWH9Z.js";import"./SelectFocusSourceContext-8xCpZ4zC.js";import"./Popover-BgtX10eU.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-7fE_Rg_u.js";import"./debounce-Be36O1Ab.js";import"./Modal-Ctj-234A.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-Bx7vb7FH.js";import"./Fade-DwNNF2Gi.js";import"./List-CJvVa9BE.js";import"./createSvgIcon-DpK9xm01.js";import"./OutlinedInput-BUfsVBBF.js";import"./FormHelperText-BQcTCbig.js";import"./FormControlLabel-BX_LkErB.js";import"./Switch-DM7A6xua.js";import"./SwitchBase-D8SgHbG6.js";import"./Radio-CvCJl2gS.js";import"./RadioGroup-B1pfAD7N.js";import"./FormGroup-DGVqYa7F.js";import"./Stack-CAeT3NaX.js";import"./styled-Dwmav77D.js";import"./Box-DjH9n2oW.js";import"./Divider-CSkhzN4H.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-B20-p7Ho.js";import"./Container-CdeZXidD.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
